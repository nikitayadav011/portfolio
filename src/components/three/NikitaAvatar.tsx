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
  fallbackPortraitSrc?: string;
}

/**
 * Reusable 3D Avatar viewport component for Nikita Yadav's custom GLB model.
 * Includes studio PMREM lighting, shadows, Action.004 AnimationMixer playback,
 * interactive drag-to-rotate, mouse parallax, scroll-linked orientation,
 * IntersectionObserver GPU idle-pause, and graceful WebGL fallback.
 */
export function NikitaAvatar({
  modelUrl = worldConfig.model3D.url,
  scrollProgressRef,
  reducedMotion,
  fallbackPortraitSrc,
}: NikitaAvatarProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasHostRef = useRef<HTMLDivElement | null>(null);
  const animPlayingRef = useRef(!reducedMotion);
  const reducedMotionRef = useRef(reducedMotion);
  const dragRef = useRef({
    active: false,
    lastX: 0,
    lastY: 0,
    targetYaw: -0.18,
    targetPitch: 0.02,
  });
  const pointerRef = useRef({ x: 0, y: 0 });
  const visibleRef = useRef(true);

  const [loadState, setLoadState] = useState<'loading' | 'ready' | 'error'>('loading');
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
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
      renderer.setSize(host.clientWidth || 420, host.clientHeight || 520);
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.08;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      host.appendChild(renderer.domElement);
    } catch {
      setWebglUnsupported(true);
      setLoadState('error');
      return;
    }

    const scene = new THREE.Scene();

    // Realistic PBR studio reflections without external HDRI dependencies
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.65;

    const camera = new THREE.PerspectiveCamera(
      36,
      (host.clientWidth || 420) / (host.clientHeight || 520),
      0.1,
      50
    );
    camera.position.set(0, 1.34, 4.95);

    // Cinematic 3-point + acid-yellow rim lighting
    const hemiLight = new THREE.HemisphereLight('#ffffff', '#181a20', 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#fff8ee', 1.85);
    keyLight.position.set(2.8, 4.6, 3.6);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 14;
    keyLight.shadow.camera.left = -2;
    keyLight.shadow.camera.right = 2;
    keyLight.shadow.camera.top = 3;
    keyLight.shadow.camera.bottom = -1;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight('#b7c4d6', 0.65);
    fillLight.position.set(-3.2, 2.1, 2.2);
    scene.add(fillLight);

    const acidRim = new THREE.SpotLight('#d7ff00', 14, 10, Math.PI * 0.35, 0.6);
    acidRim.position.set(-2.2, 2.8, -2.5);
    scene.add(acidRim);

    // Ground shadow disc & subtle HUD ring plinth
    const plinthGroup = new THREE.Group();
    const shadowGeo = new THREE.CircleGeometry(1.5, 48);
    const shadowMat = new THREE.ShadowMaterial({ opacity: 0.45 });
    const shadowDisc = new THREE.Mesh(shadowGeo, shadowMat);
    shadowDisc.rotation.x = -Math.PI / 2;
    shadowDisc.receiveShadow = true;

    const ringGeo = new THREE.RingGeometry(0.95, 0.985, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: '#d7ff00',
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.55,
    });
    const plinthRing = new THREE.Mesh(ringGeo, ringMat);
    plinthRing.rotation.x = -Math.PI / 2;
    plinthRing.position.y = 0.004;

    const outerRingGeo = new THREE.RingGeometry(1.22, 1.235, 64);
    const outerRingMat = new THREE.MeshBasicMaterial({
      color: '#ffffff',
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.16,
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
        targetSize: 2.35,
      },
      true
    )
      .then((handle) => {
        if (!handle || disposed) {
          handle?.dispose();
          if (!disposed) setLoadState('error');
          return;
        }

        disposeModel = handle.dispose;
        avatarHolder.add(handle.group);

        // Inspect Action.004 and attach ping-pong mixer for seamless natural idle loop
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
        if (!disposed) setLoadState('error');
      });

    // Pause animation loop automatically when Hero scrolls off-screen
    const observer = new IntersectionObserver(
      (entries) => {
        visibleRef.current = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(stage);

    const onResize = () => {
      if (!host) return;
      const w = host.clientWidth || 420;
      const h = host.clientHeight || 520;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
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
          Math.min(0.3, dragRef.current.targetPitch + dy * 0.005)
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

      const targetYaw = dragRef.current.targetYaw + idleDrift + mouseYaw + scrollShift * 0.65;
      const targetPitch = dragRef.current.targetPitch;

      smoothYaw += (targetYaw - smoothYaw) * 0.08;
      smoothPitch += (targetPitch - smoothPitch) * 0.08;

      avatarHolder.rotation.y = smoothYaw;
      avatarHolder.rotation.x = smoothPitch;
      avatarHolder.position.y = scrollShift * 0.14;

      camera.lookAt(0, 1.24, 0);
      renderer.render(scene, camera);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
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
    dragRef.current.targetYaw = -0.18;
    dragRef.current.targetPitch = 0.02;
  };

  return (
    <div
      ref={stageRef}
      className="avatar-stage-shell"
      data-cursor="ROTATE"
      aria-label="Interactive 3D Avatar of Nikita Yadav"
    >
      <div className="avatar-stage-header">
        <span className="font-mono" style={{ color: 'var(--acid)' }}>
          3D AVATAR // NIKITA YADAV
        </span>
        <span className="font-mono" style={{ color: 'var(--text-secondary)' }}>
          {loadState === 'ready'
            ? 'GLB.LOADED'
            : loadState === 'loading'
              ? 'LOADING GLB...'
              : 'FALLBACK VIEW'}
        </span>
      </div>

      <div
        ref={canvasHostRef}
        className="avatar-canvas-host"
        onPointerDown={handleCanvasPointerDown}
      >
        {loadState === 'loading' ? (
          <div className="avatar-overlay-msg">
            <span className="font-mono">CALIBRATING 3D AVATAR...</span>
          </div>
        ) : null}

        {(loadState === 'error' || webglUnsupported) && fallbackPortraitSrc ? (
          <img
            src={fallbackPortraitSrc}
            alt="Nikita Yadav portrait fallback"
            className="avatar-fallback-img"
          />
        ) : null}
      </div>

      <div className="avatar-stage-footer">
        <span className="font-mono" style={{ fontSize: '0.62rem', color: 'var(--text-secondary)' }}>
          DRAG TO ROTATE 360°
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
