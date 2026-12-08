import * as THREE from 'three';
import { worldConfig } from '../../data/worldConfig';
import { loadCustomGLTFModel, type LoadedModelHandle } from './modelLoader';

export interface UniverseController {
  update: (
    time: number,
    scrollProgress: number,
    pointerX: number,
    pointerY: number,
    dragYaw: number,
    dragPitch: number,
    activeSkillId: string | null,
    enterImpulse: number,
    reducedMotion: boolean
  ) => void;
  resize: (width: number, height: number) => void;
  dispose: () => void;
}

function createParticleSprite(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 48;
  canvas.height = 48;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(24, 24, 0, 24, 24, 24);
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.32, 'rgba(215, 255, 0, 0.55)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 48, 48);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export function createUniverseScene(
  container: HTMLElement,
  isMobile: boolean,
  onModelModeChange?: (mode: 'abstract' | 'custom-glb') => void
): UniverseController {
  const width = container.clientWidth || window.innerWidth;
  const height = container.clientHeight || window.innerHeight;

  const renderer = new THREE.WebGLRenderer({
    antialias: !isMobile,
    alpha: true,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.35 : 1.8));
  renderer.setSize(width, height);
  renderer.shadowMap.enabled = !isMobile;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#050506');
  scene.fog = new THREE.FogExp2('#050506', 0.02);

  const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 240);

  // Studio & Tactical HUD Lighting
  const ambientLight = new THREE.AmbientLight('#9ba0a6', 0.55);
  scene.add(ambientLight);

  const keySpot = new THREE.DirectionalLight('#f3f4f6', 2.2);
  keySpot.position.set(7, 12, 9);
  keySpot.castShadow = !isMobile;
  keySpot.shadow.mapSize.set(1024, 1024);
  scene.add(keySpot);

  const acidRimLight = new THREE.PointLight('#d7ff00', 38, 42, 1.6);
  acidRimLight.position.set(-4, 3, 4);
  scene.add(acidRimLight);

  const depthLight = new THREE.PointLight('#d7ff00', 42, 65, 1.5);
  depthLight.position.set(4, 5, -56);
  scene.add(depthLight);

  // Shared Materials (Obsidian, Brushed Titanium, Controlled Acid Yellow)
  const obsidianMat = new THREE.MeshStandardMaterial({
    color: '#0e1013',
    metalness: 0.82,
    roughness: 0.3,
  });

  const titaniumMat = new THREE.MeshStandardMaterial({
    color: '#c4c8ce',
    metalness: 0.9,
    roughness: 0.22,
  });

  const acidFilamentMat = new THREE.MeshBasicMaterial({
    color: '#d7ff00',
    wireframe: true,
    transparent: true,
    opacity: 0.32,
  });

  const acidGlowMat = new THREE.MeshStandardMaterial({
    color: '#d7ff00',
    emissive: '#d7ff00',
    emissiveIntensity: 1.4,
    metalness: 0.3,
    roughness: 0.2,
  });

  const disposables: Array<{ dispose: () => void }> = [
    obsidianMat,
    titaniumMat,
    acidFilamentMat,
    acidGlowMat,
  ];

  // Technical Horizon Grid Floor
  const floorGrid = new THREE.GridHelper(260, 68, '#363b42', '#131519');
  floorGrid.position.set(0, -4.5, -64);
  if (Array.isArray(floorGrid.material)) {
    floorGrid.material.forEach((m) => {
      m.transparent = true;
      m.opacity = 0.42;
      disposables.push(m);
    });
  } else {
    floorGrid.material.transparent = true;
    floorGrid.material.opacity = 0.42;
    disposables.push(floorGrid.material);
  }
  disposables.push(floorGrid.geometry);
  scene.add(floorGrid);

  // Shadow-receiving dark plinth plane beneath focal model
  const shadowPlaneGeo = new THREE.PlaneGeometry(40, 40);
  const shadowPlaneMat = new THREE.ShadowMaterial({ opacity: 0.35 });
  disposables.push(shadowPlaneGeo, shadowPlaneMat);
  const shadowPlane = new THREE.Mesh(shadowPlaneGeo, shadowPlaneMat);
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.set(0, -4.48, 0);
  shadowPlane.receiveShadow = true;
  scene.add(shadowPlane);

  // ---------------------------------------------------------------------------
  // FOCAL 3D STAGE (Supports Custom GLB/GLTF + Abstract Placeholder Sculpture)
  // ---------------------------------------------------------------------------
  const focalRoot = new THREE.Group();
  focalRoot.position.set(0, 0.25, 0);
  scene.add(focalRoot);

  const placeholderGroup = new THREE.Group();
  focalRoot.add(placeholderGroup);

  const outerGyroGeo = new THREE.TorusGeometry(3.4, 0.038, 12, 88);
  const innerGyroGeo = new THREE.TorusGeometry(2.45, 0.028, 12, 72);
  const coreGeo = new THREE.IcosahedronGeometry(1.12, 0);
  const cageGeo = new THREE.OctahedronGeometry(1.68, 0);
  disposables.push(outerGyroGeo, innerGyroGeo, coreGeo, cageGeo);

  const outerGyro = new THREE.Mesh(outerGyroGeo, titaniumMat);
  const innerGyro = new THREE.Mesh(innerGyroGeo, acidGlowMat);
  const coreMesh = new THREE.Mesh(coreGeo, obsidianMat);
  coreMesh.castShadow = true;
  coreMesh.receiveShadow = true;
  const cageMesh = new THREE.Mesh(cageGeo, acidFilamentMat);

  placeholderGroup.add(outerGyro, innerGyro, coreMesh, cageMesh);

  let customModelHandle: LoadedModelHandle | null = null;
  let disposed = false;

  if (worldConfig.model3D.url) {
    loadCustomGLTFModel(worldConfig.model3D)
      .then((handle) => {
        if (!handle || disposed) {
          handle?.dispose();
          return;
        }
        customModelHandle = handle;
        placeholderGroup.visible = false;
        focalRoot.add(handle.group);
        onModelModeChange?.('custom-glb');
      })
      .catch(() => {
        onModelModeChange?.('abstract');
      });
  }

  // Architectural Monolith Columns around Threshold
  const pillarGeo = new THREE.BoxGeometry(0.45, 13, 0.45);
  disposables.push(pillarGeo);
  for (let i = 0; i < 10; i++) {
    const angle = (i / 10) * Math.PI * 2;
    const pillar = new THREE.Mesh(pillarGeo, obsidianMat);
    pillar.position.set(Math.cos(angle) * 10, 1.5, Math.sin(angle) * 10);
    pillar.castShadow = true;
    scene.add(pillar);
  }

  // ---------------------------------------------------------------------------
  // CHAPTER 03: Timeline Frames (z = -32 to -52)
  // ---------------------------------------------------------------------------
  const frameGeo = new THREE.TorusGeometry(5.1, 0.045, 8, 4); // Diamond square frame
  disposables.push(frameGeo);
  const frames: THREE.Mesh[] = [-32, -42, -52].map((z, idx) => {
    const frame = new THREE.Mesh(frameGeo, idx === 1 ? acidGlowMat : titaniumMat);
    frame.position.set(idx % 2 === 0 ? -0.8 : 0.8, 0.2, z);
    frame.rotation.z = Math.PI / 4;
    scene.add(frame);
    return frame;
  });

  // ---------------------------------------------------------------------------
  // CHAPTER 04: Technical Skill Constellation (z = -68)
  // ---------------------------------------------------------------------------
  const constellationGroup = new THREE.Group();
  constellationGroup.position.set(0, 0.3, -68);
  scene.add(constellationGroup);

  const nodeGeo = new THREE.OctahedronGeometry(0.36, 0);
  const haloGeo = new THREE.RingGeometry(0.54, 0.6, 24);
  disposables.push(nodeGeo, haloGeo);

  const skillMeshes = new Map<string, { mesh: THREE.Mesh; halo: THREE.Mesh; basePos: THREE.Vector3 }>();
  const orbitRadius = 4.2;

  worldConfig.skills.forEach((skill) => {
    const rad = (skill.orbitAngle * Math.PI) / 180;
    const pos = new THREE.Vector3(
      Math.cos(rad) * orbitRadius * skill.orbitRadius,
      skill.elevation * 4.2,
      Math.sin(rad) * orbitRadius * skill.orbitRadius
    );
    const mat = obsidianMat.clone();
    disposables.push(mat);
    const mesh = new THREE.Mesh(nodeGeo, mat);
    mesh.position.copy(pos);

    const haloMat = new THREE.MeshBasicMaterial({
      color: '#d7ff00',
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.45,
    });
    disposables.push(haloMat);
    const halo = new THREE.Mesh(haloGeo, haloMat);
    halo.position.copy(pos);
    halo.rotation.x = Math.PI / 2;

    constellationGroup.add(mesh, halo);
    skillMeshes.set(skill.id, { mesh, halo, basePos: pos });
  });

  const filamentPositions: number[] = [];
  worldConfig.skills.forEach((skill) => {
    const origin = skillMeshes.get(skill.id)?.basePos;
    if (!origin) return;
    skill.connections.forEach((targetId) => {
      const target = skillMeshes.get(targetId)?.basePos;
      if (!target) return;
      filamentPositions.push(origin.x, origin.y, origin.z, target.x, target.y, target.z);
    });
  });
  const filamentGeo = new THREE.BufferGeometry();
  filamentGeo.setAttribute('position', new THREE.Float32BufferAttribute(filamentPositions, 3));
  const filamentMat = new THREE.LineBasicMaterial({
    color: '#d7ff00',
    transparent: true,
    opacity: 0.24,
  });
  disposables.push(filamentGeo, filamentMat);
  constellationGroup.add(new THREE.LineSegments(filamentGeo, filamentMat));

  // ---------------------------------------------------------------------------
  // CHAPTER 05-08: Archive Slabs, Kinetic Wave & Horizon Beacon
  // ---------------------------------------------------------------------------
  const slabGeo = new THREE.BoxGeometry(1.6, 4.4, 0.14);
  disposables.push(slabGeo);
  const slabOffsets = [
    new THREE.Vector3(-4.2, 0.2, -85),
    new THREE.Vector3(4.2, -0.1, -90),
    new THREE.Vector3(-3.4, 0.4, -95),
  ];
  const slabs = slabOffsets.map((pos, idx) => {
    const slab = new THREE.Mesh(slabGeo, idx === 1 ? titaniumMat : obsidianMat);
    slab.position.copy(pos);
    slab.rotation.y = idx % 2 === 0 ? 0.35 : -0.35;
    scene.add(slab);
    return slab;
  });

  const ribbonPoints: THREE.Vector3[] = [];
  for (let i = 0; i < 40; i++) {
    const t = i / 39;
    ribbonPoints.push(
      new THREE.Vector3(
        Math.sin(t * Math.PI * 3.1) * 5.2,
        Math.cos(t * Math.PI * 2.2) * 1.8,
        -102 - t * 14
      )
    );
  }
  const ribbonGeo = new THREE.TubeGeometry(
    new THREE.CatmullRomCurve3(ribbonPoints),
    90,
    0.032,
    6,
    false
  );
  const ribbonMat = new THREE.MeshBasicMaterial({
    color: '#d7ff00',
    transparent: true,
    opacity: 0.42,
  });
  disposables.push(ribbonGeo, ribbonMat);
  const ribbonMesh = new THREE.Mesh(ribbonGeo, ribbonMat);
  scene.add(ribbonMesh);

  const beaconGroup = new THREE.Group();
  beaconGroup.position.set(0, 0.4, -128);
  scene.add(beaconGroup);
  const beaconCore = new THREE.Mesh(new THREE.OctahedronGeometry(1.25, 0), obsidianMat);
  const beaconRing = new THREE.Mesh(new THREE.TorusGeometry(3.2, 0.03, 12, 80), titaniumMat);
  const beaconAccent = new THREE.Mesh(new THREE.TorusGeometry(4.3, 0.025, 12, 80), acidGlowMat);
  disposables.push(beaconCore.geometry, beaconRing.geometry, beaconAccent.geometry);
  beaconGroup.add(beaconCore, beaconRing, beaconAccent);

  // Atmospheric Dust Particles
  const particleCount = isMobile ? 360 : 840;
  const particlePositions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    particlePositions[i * 3] = (Math.random() - 0.5) * 34;
    particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 18;
    particlePositions[i * 3 + 2] = 16 - Math.random() * 158;
  }
  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
  const particleTex = createParticleSprite();
  const particleMat = new THREE.PointsMaterial({
    size: isMobile ? 0.3 : 0.24,
    map: particleTex,
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    color: '#d7ff00',
  });
  disposables.push(particleGeo, particleTex, particleMat);
  const particles = new THREE.Points(particleGeo, particleMat);
  scene.add(particles);

  // Camera Spline across all 8 sections
  const camCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.7, 11.4),
    new THREE.Vector3(3.3, 0.9, -15),
    new THREE.Vector3(-1.4, 0.6, -34),
    new THREE.Vector3(0.4, 1.3, -57.5),
    new THREE.Vector3(-2.6, 0.7, -79),
    new THREE.Vector3(2.8, 0.8, -98),
    new THREE.Vector3(0, 1.8, -114),
    new THREE.Vector3(0, 0.6, -120.5),
  ]);

  const lookCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.25, 0),
    new THREE.Vector3(0, 0.3, -24),
    new THREE.Vector3(0, 0.1, -46),
    new THREE.Vector3(0, 0.3, -68),
    new THREE.Vector3(0, 0.2, -90),
    new THREE.Vector3(0, 0.2, -110),
    new THREE.Vector3(0, 0.8, -128),
    new THREE.Vector3(0, 0.4, -128),
  ]);

  const atmospheres = [
    { bg: new THREE.Color('#050506'), rim: new THREE.Color('#d7ff00'), density: 0.02, intensity: 40 },
    { bg: new THREE.Color('#07080a'), rim: new THREE.Color('#f3f4f6'), density: 0.018, intensity: 44 },
    { bg: new THREE.Color('#060709'), rim: new THREE.Color('#d7ff00'), density: 0.022, intensity: 42 },
    { bg: new THREE.Color('#050607'), rim: new THREE.Color('#d7ff00'), density: 0.019, intensity: 54 },
    { bg: new THREE.Color('#08090c'), rim: new THREE.Color('#c4c8ce'), density: 0.018, intensity: 48 },
    { bg: new THREE.Color('#070709'), rim: new THREE.Color('#d7ff00'), density: 0.017, intensity: 46 },
    { bg: new THREE.Color('#050608'), rim: new THREE.Color('#d7ff00'), density: 0.015, intensity: 56 },
    { bg: new THREE.Color('#050506'), rim: new THREE.Color('#d7ff00'), density: 0.019, intensity: 42 },
  ];
  const mixBg = new THREE.Color('#050506');
  const mixRim = new THREE.Color('#d7ff00');

  let smoothScroll = 0;
  let smoothPointerX = 0;
  let smoothPointerY = 0;
  let smoothYaw = 0;
  let smoothPitch = 0;
  const camPos = new THREE.Vector3();
  const lookTarget = new THREE.Vector3();

  return {
    update(
      time,
      scrollProgress,
      pointerX,
      pointerY,
      dragYaw,
      dragPitch,
      activeSkillId,
      enterImpulse,
      reducedMotion
    ) {
      const clampedScroll = Math.max(0, Math.min(1, scrollProgress));
      const lerp = reducedMotion ? 0.35 : 0.085;
      smoothScroll += (clampedScroll - smoothScroll) * lerp;

      const motionScale = reducedMotion ? 0 : 1;
      smoothPointerX += (pointerX * motionScale - smoothPointerX) * 0.06;
      smoothPointerY += (pointerY * motionScale - smoothPointerY) * 0.06;
      smoothYaw += (dragYaw - smoothYaw) * 0.1;
      smoothPitch += (dragPitch - smoothPitch) * 0.1;

      camCurve.getPointAt(smoothScroll, camPos);
      lookCurve.getPointAt(smoothScroll, lookTarget);

      camera.position.set(
        camPos.x + smoothPointerX * 0.9,
        camPos.y + smoothPointerY * 0.5,
        camPos.z - enterImpulse * 3.4
      );
      camera.lookAt(
        lookTarget.x + smoothPointerX * 0.3,
        lookTarget.y + smoothPointerY * 0.18,
        lookTarget.z
      );

      // Interactive drag + scroll-controlled rotation on focal 3D model / centerpiece
      focalRoot.rotation.y = smoothYaw + (reducedMotion ? 0 : time * 0.22 + smoothScroll * Math.PI * 1.5);
      focalRoot.rotation.x = smoothPitch + (reducedMotion ? 0 : Math.sin(time * 0.35) * 0.12);

      if (!reducedMotion) {
        outerGyro.rotation.z = time * 0.14;
        innerGyro.rotation.x = time * 0.24;
        cageMesh.rotation.y = -time * 0.2;

        frames.forEach((f, idx) => {
          f.rotation.z = Math.PI / 4 + Math.sin(time * 0.25 + idx) * 0.06;
        });

        constellationGroup.rotation.y = time * 0.14;
        ribbonMesh.rotation.z = Math.sin(time * 0.35) * 0.07;

        slabs.forEach((s, idx) => {
          s.position.y = slabOffsets[idx].y + Math.sin(time * 0.55 + idx * 1.4) * 0.22;
        });

        beaconCore.rotation.y = time * 0.25;
        beaconRing.rotation.x = Math.PI * 0.36;
        beaconRing.rotation.y = time * 0.16;
        beaconAccent.rotation.z = -time * 0.18;
        particles.rotation.z = time * 0.012;
      }

      skillMeshes.forEach(({ mesh, halo, basePos }, id) => {
        const isActive = activeSkillId === id;
        const targetScale = isActive ? 1.55 : 1.0;
        mesh.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
        halo.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
        const mat = mesh.material as THREE.MeshStandardMaterial;
        mat.emissive.set(isActive ? '#d7ff00' : '#000000');
        mat.emissiveIntensity = isActive ? 0.9 : 0;
        mesh.position.y =
          basePos.y + (reducedMotion ? 0 : Math.sin(time * 0.9 + basePos.x) * 0.16);
        halo.position.y = mesh.position.y;
      });

      // Scroll-evolving lighting & fog atmosphere
      acidRimLight.position.z = camera.position.z - 5;
      const scaled = smoothScroll * (atmospheres.length - 1);
      const idxA = Math.min(atmospheres.length - 1, Math.floor(scaled));
      const idxB = Math.min(atmospheres.length - 1, idxA + 1);
      const mix = scaled - idxA;
      const a = atmospheres[idxA];
      const b = atmospheres[idxB];

      mixBg.copy(a.bg).lerp(b.bg, mix);
      mixRim.copy(a.rim).lerp(b.rim, mix);

      (scene.background as THREE.Color).copy(mixBg);
      if (scene.fog instanceof THREE.FogExp2) {
        scene.fog.color.copy(mixBg);
        scene.fog.density = a.density + (b.density - a.density) * mix;
      }
      acidRimLight.color.copy(mixRim);
      acidRimLight.intensity = a.intensity + (b.intensity - a.intensity) * mix;

      renderer.render(scene, camera);
    },

    resize(newWidth, newHeight) {
      if (newWidth <= 0 || newHeight <= 0) return;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    },

    dispose() {
      disposed = true;
      customModelHandle?.dispose();
      disposables.forEach((item) => item.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    },
  };
}
