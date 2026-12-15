import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { worldConfig } from '../../data/worldConfig';
import { loadCustomGLTFModel } from './modelLoader';

interface NikitaAvatarProps {
  modelUrl?: string | null;
  scrollProgressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
}

/**
 * Reusable 3D Avatar viewport component for Nikita Yadav's custom GLB model.
 * Renders cleanly in the deep-blue starfield without opaque framing boxes,
 * using neutral studio key lighting + cosmic cobalt/cyan rim glow, Action.004 playback,
 * interactive drag rotation, mouse tilt, scroll motion, and WebGL fallback.
 */
export function NikitaAvatar({
  modelUrl = worldConfig.model3D.url,
  scrollProgressRef,
  reducedMotion,
}: NikitaAvatarProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasHostRef = useRef<HTMLDivElement | null>(null);
  const animPlayingRef = useRef(!reducedMotion);
  const reducedMotionRef = useRef(reducedMotion);
  const dragRef = useRef({
    active: false,
    lastX: 0,
    lastY: 0,
    targetYaw: -0.2,
    targetPitch: 0.02,
  });
  const pointerRef = useRef({ x: 0, y: 0 });
  const visibleRef = useRef(true);

  const [loadState, setLoadState] = useState<'loading' | 'ready' | 'error'>('loading');
  const [errorReason, setErrorReason] = useState<string | null>(null);
  const [hasAnimation, setHasAnimation] = useState(false);
  const [isPlaying, setIsPlaying] = useState(!reducedMotion);
  const [webglUnsupported, setWebglUnsupported] = useState(false);

  useEffect(() => {
    reducedMotionRef.current = reducedMotion;
    if (reducedMotion) {
      animPlayingRef.current = false;
      setIsPlaying(false);
    }
  }, [reducedMotion]);

  useEffect(() => {
    const stage = stageRef.current;
    const host = canvasHostRef.current;
    if (!stage || !host) return;

    if (!modelUrl) {
      setErrorReason('Missing 3D model URL in worldConfig.model3D.url.');
      setLoadState('error');
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      const isMobile = window.innerWidth < 768;
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.4 : 1.85));
      renderer.setSize(host.clientWidth || 500, host.clientHeight || 640);
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.08;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      host.appendChild(renderer.domElement);
    } catch {
      setWebglUnsupported(true);
      setErrorReason('WebGL context is unavailable on this browser/device.');
      setLoadState('error');
      return;
    }

    const scene = new THREE.Scene();

    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.65;

    const applyResponsiveCameraFraming = (w: number, h: number) => {
      const aspect = w / Math.max(1, h);
      const isNarrow = w < 420 || aspect < 0.72;
      camera.aspect = aspect;
      camera.fov = isNarrow ? 37 : 35;
      camera.position.set(0, isNarrow ? 1.42 : 1.4, isNarrow ? 5.35 : 4.9);
      camera.updateProjectionMatrix();
    };

    const initialW = host.clientWidth || 500;
    const initialH = host.clientHeight || 640;
    const camera = new THREE.PerspectiveCamera(35, initialW / initialH, 0.1, 50);
    applyResponsiveCameraFraming(initialW, initialH);

    const hemiLight = new THREE.HemisphereLight('#f8fafc', '#030614', 0.92);
    scene.add(hemiLight);

    // Neutral warm key light preserves original skin tone & textures accurately
    const keyLight = new THREE.DirectionalLight('#fffaf2', 1.85);
    keyLight.position.set(2.8, 4.8, 3.8);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 14;
    keyLight.shadow.camera.left = -2;
    keyLight.shadow.camera.right = 2;
    keyLight.shadow.camera.top = 3.2;
    keyLight.shadow.camera.bottom = -1;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight('#8b5cf6', 0.62);
    fillLight.position.set(-3.2, 2.2, 2.0);
    scene.add(fillLight);

    const cosmicRim = new THREE.SpotLight('#22d3ee', 18, 12, Math.PI * 0.36, 0.65);
    cosmicRim.position.set(-2.4, 2.9, -2.5);
    scene.add(cosmicRim);

    // Subtle electric-cyan + violet orbital plinth under avatar
    const plinthGroup = new THREE.Group();
    const shadowGeo = new THREE.CircleGeometry(1.65, 48);
    const shadowMat = new THREE.ShadowMaterial({ opacity: 0.42 });
    const shadowDisc = new THREE.Mesh(shadowGeo, shadowMat);
    shadowDisc.rotation.x = -Math.PI / 2;
    shadowDisc.receiveShadow = true;

    const ringGeo = new THREE.RingGeometry(1.02, 1.055, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: '#22d3ee',
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.78,
    });
    const plinthRing = new THREE.Mesh(ringGeo, ringMat);
    plinthRing.rotation.x = -Math.PI / 2;
    plinthRing.position.y = 0.004;

    const outerRingGeo = new THREE.RingGeometry(1.38, 1.4, 64);
    const outerRingMat = new THREE.MeshBasicMaterial({
      color: '#8b5cf6',
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.52,
    });
    const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);
    outerRing.rotation.x = -Math.PI / 2;
    outerRing.position.y = 0.003;

    plinthGroup.add(shadowDisc, plinthRing, outerRing);
    scene.add(plinthGroup);

    const avatarHolder = new THREE.Group();
    scene.add(avatarHolder);

    let disposed = false;
    let mixer: THREE.AnimationMixer | null = null;
    let disposeModel: (() => void) | null = null;

    loadCustomGLTFModel(
      {
        ...worldConfig.model3D,
        url: modelUrl,
      },
      true
    )
      .then((handle) => {
        if (!handle || disposed) {
          handle?.dispose();
          if (!disposed) {
            setErrorReason(`Missing or invalid 3D model file at ${modelUrl}`);
            setLoadState('error');
          }
          return;
        }

        disposeModel = handle.dispose;
        avatarHolder.add(handle.group);

        const actionClip =
          handle.animations.find((clip) => clip.name === 'Action.004') ?? handle.animations[0];

        if (actionClip) {
          mixer = new THREE.AnimationMixer(handle.group);
          const action = mixer.clipAction(actionClip);
          action.setLoop(THREE.LoopPingPong, Infinity);
          action.timeScale = 0.78;
          action.play();
          setHasAnimation(true);
        }

        setLoadState('ready');
      })
      .catch(() => {
        if (!disposed) {
          setErrorReason(`Unable to load 3D model asset from ${modelUrl}`);
          setLoadState('error');
        }
      });

    const observer = new IntersectionObserver(
      (entries) => {
        visibleRef.current = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(stage);

    let resizeRaf = 0;
    const onResize = () => {
      if (resizeRaf) window.cancelAnimationFrame(resizeRaf);
      resizeRaf = window.requestAnimationFrame(() => {
        if (!host) return;
        const w = host.clientWidth || 500;
        const h = host.clientHeight || 640;
        applyResponsiveCameraFraming(w, h);
        renderer.setSize(w, h);
      });
    };

    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(host);

    const onPointerMove = (e: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      pointerRef.current.x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      pointerRef.current.y = -(((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1);

      if (dragRef.current.active) {
        const dx = e.clientX - dragRef.current.lastX;
        const dy = e.clientY - dragRef.current.lastY;
        dragRef.current.targetYaw += dx * 0.011;
        dragRef.current.targetPitch = Math.max(
          -0.25,
          Math.min(0.28, dragRef.current.targetPitch + dy * 0.005)
        );
        dragRef.current.lastX = e.clientX;
        dragRef.current.lastY = e.clientY;
      }
    };

    const onPointerUp = () => {
      dragRef.current.active = false;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('pointercancel', onPointerUp, { passive: true });

    let smoothYaw = dragRef.current.targetYaw;
    let smoothPitch = dragRef.current.targetPitch;
    let prevNow = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      rafId = window.requestAnimationFrame(tick);
      const delta = Math.min(0.05, (now - prevNow) * 0.001);
      prevNow = now;

      if (!visibleRef.current) return;

      if (mixer && animPlayingRef.current && !reducedMotionRef.current) {
        mixer.update(delta);
      }

      const scrollShift = Math.min(1, scrollProgressRef.current * 4.5);
      const idleDrift =
        reducedMotionRef.current || dragRef.current.active
          ? 0
          : Math.sin(now * 0.00055) * 0.14;
      const mouseYaw = reducedMotionRef.current
        ? 0
        : Math.max(-0.22, Math.min(0.22, pointerRef.current.x * 0.16));

      const targetYaw = dragRef.current.targetYaw + idleDrift + mouseYaw + scrollShift * 0.72;
      const targetPitch = dragRef.current.targetPitch;

      smoothYaw += (targetYaw - smoothYaw) * 0.08;
      smoothPitch += (targetPitch - smoothPitch) * 0.08;

      avatarHolder.rotation.y = smoothYaw;
      avatarHolder.rotation.x = smoothPitch;
      avatarHolder.position.y = scrollShift * 0.16;

      camera.lookAt(0, 1.32, 0);
      renderer.render(scene, camera);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      disposed = true;
      if (resizeRaf) window.cancelAnimationFrame(resizeRaf);
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      observer.disconnect();
      resizeObserver.disconnect();

      mixer?.stopAllAction();
      disposeModel?.();
      shadowGeo.dispose();
      shadowMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      outerRingGeo.dispose();
      outerRingMat.dispose();
      envTarget.dispose();
      roomEnv.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [modelUrl, scrollProgressRef]);

  const handleCanvasPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragRef.current.active = true;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
  };

  const handleTogglePlay = () => {
    const next = !isPlaying;
    animPlayingRef.current = next;
    setIsPlaying(next);
  };

  const handleResetView = () => {
    dragRef.current.targetYaw = -0.2;
    dragRef.current.targetPitch = 0.02;
  };

  return (
    <div
      ref={stageRef}
      className="avatar-stage-shell"
      data-cursor="ROTATE"
      aria-label="Interactive 3D Avatar of Nikita Yadav"
    >
      <div className="avatar-stage-header font-mono">
        <span style={{ color: 'var(--cyan)' }}>3D AVATAR // NIKITA YADAV</span>
        <span style={{ color: loadState === 'error' ? '#ff7b7b' : 'var(--text-muted)' }}>
          {loadState === 'ready'
            ? 'GLB.READY // ACTION.004'
            : loadState === 'loading'
              ? 'LOADING GLB...'
              : webglUnsupported
                ? 'WEBGL UNAVAILABLE'
                : 'MODEL LOAD ERROR'}
        </span>
      </div>

      <div
        ref={canvasHostRef}
        className="avatar-canvas-host"
        onPointerDown={handleCanvasPointerDown}
      >
        {loadState === 'loading' ? (
          <div className="avatar-overlay-msg">
            <span className="font-mono">SYNCHRONIZING 3D AVATAR...</span>
          </div>
        ) : null}

        {loadState === 'error' ? (
          <div className="avatar-error-box" role="alert">
            <div className="font-mono" style={{ color: 'var(--cyan)', fontSize: '0.68rem' }}>
              3D ASSET DIAGNOSTIC
            </div>
            <p style={{ margin: '0.45rem 0 0', fontSize: '0.88rem', color: 'var(--white)' }}>
              {errorReason}
            </p>
          </div>
        ) : null}
      </div>

      <div className="avatar-stage-footer">
        <span className="font-mono" style={{ fontSize: '0.62rem', color: 'var(--text-muted)' }}>
          DRAG TO ROTATE 360° · SCROLL SYNCED
        </span>

        <div style={{ display: 'inline-flex', gap: '0.4rem' }}>
          {hasAnimation ? (
            <button
              type="button"
              onClick={handleTogglePlay}
              className="avatar-ctrl-btn"
              aria-label={isPlaying ? 'Pause avatar animation' : 'Play avatar animation'}
              data-cursor={isPlaying ? 'PAUSE' : 'PLAY'}
            >
              {isPlaying ? <Pause size={12} /> : <Play size={12} />}
              <span>{isPlaying ? 'Motion' : 'Paused'}</span>
            </button>
          ) : null}

          <button
            type="button"
            onClick={handleResetView}
            className="avatar-ctrl-btn"
            aria-label="Reset 3D camera angle"
            data-cursor="RESET"
          >
            <RotateCcw size={12} />
            <span>Reset</span>
          </button>
        </div>
      </div>
    </div>
  );
}
