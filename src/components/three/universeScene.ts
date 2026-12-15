import * as THREE from 'three';
import { worldConfig } from '../../data/worldConfig';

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

function createGlowTexture(innerHex: string, midHex: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, innerHex);
    grad.addColorStop(0.32, midHex);
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export function createUniverseScene(
  container: HTMLElement,
  isMobile: boolean
): UniverseController {
  const width = container.clientWidth || window.innerWidth;
  const height = container.clientHeight || window.innerHeight;

  const renderer = new THREE.WebGLRenderer({
    antialias: !isMobile,
    alpha: true,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.35 : 1.75));
  renderer.setSize(width, height);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#030816');
  scene.fog = new THREE.FogExp2('#030816', 0.015);

  const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 280);

  // Atmospheric Deep-Blue & Cyan Cosmic Lighting
  const ambientLight = new THREE.AmbientLight('#4f7bc8', 0.75);
  scene.add(ambientLight);

  const keyLight = new THREE.DirectionalLight('#eef5ff', 1.4);
  keyLight.position.set(10, 16, 12);
  scene.add(keyLight);

  const cosmicPoint = new THREE.PointLight('#6bb8ff', 48, 70, 1.5);
  cosmicPoint.position.set(0, 4, 2);
  scene.add(cosmicPoint);

  const deepPoint = new THREE.PointLight('#2d5399', 58, 95, 1.4);
  deepPoint.position.set(-4, 6, -90);
  scene.add(deepPoint);

  // Shared Materials
  const cobaltMetalMat = new THREE.MeshStandardMaterial({
    color: '#0c1c40',
    metalness: 0.78,
    roughness: 0.28,
  });

  const cyanGlowMat = new THREE.MeshBasicMaterial({
    color: '#6bb8ff',
    transparent: true,
    opacity: 0.55,
  });

  const cyanWireMat = new THREE.MeshBasicMaterial({
    color: '#6bb8ff',
    wireframe: true,
    transparent: true,
    opacity: 0.14,
  });

  const starlightMat = new THREE.MeshBasicMaterial({
    color: '#a8d8ff',
    transparent: true,
    opacity: 0.42,
  });

  const disposables: Array<{ dispose: () => void }> = [
    cobaltMetalMat,
    cyanGlowMat,
    cyanWireMat,
    starlightMat,
  ];

  // ---------------------------------------------------------------------------
  // LAYER 1 & 2: Deep Blue Cosmic Starfield & Nebula Dust (z = +24 to -190)
  // ---------------------------------------------------------------------------
  const starCount = isMobile ? 550 : 1350;
  const starPos = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    starPos[i * 3] = (Math.random() - 0.5) * 68;
    starPos[i * 3 + 1] = (Math.random() - 0.5) * 38;
    starPos[i * 3 + 2] = 24 - Math.random() * 215;
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  const starTex = createGlowTexture('rgba(238,245,255,1)', 'rgba(107,184,255,0.45)');
  const starMat = new THREE.PointsMaterial({
    size: isMobile ? 0.3 : 0.24,
    map: starTex,
    transparent: true,
    opacity: 0.85,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    color: '#eef5ff',
  });
  disposables.push(starGeo, starTex, starMat);
  const starField = new THREE.Points(starGeo, starMat);
  scene.add(starField);

  const nebulaCount = isMobile ? 160 : 420;
  const nebulaPos = new Float32Array(nebulaCount * 3);
  for (let i = 0; i < nebulaCount; i++) {
    nebulaPos[i * 3] = (Math.random() - 0.5) * 44;
    nebulaPos[i * 3 + 1] = (Math.random() - 0.5) * 24;
    nebulaPos[i * 3 + 2] = 18 - Math.random() * 200;
  }
  const nebulaGeo = new THREE.BufferGeometry();
  nebulaGeo.setAttribute('position', new THREE.BufferAttribute(nebulaPos, 3));
  const nebulaTex = createGlowTexture('rgba(107,184,255,0.85)', 'rgba(45,83,153,0.22)');
  const nebulaMat = new THREE.PointsMaterial({
    size: isMobile ? 1.15 : 1.0,
    map: nebulaTex,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    color: '#4f8dff',
  });
  disposables.push(nebulaGeo, nebulaTex, nebulaMat);
  const nebulaField = new THREE.Points(nebulaGeo, nebulaMat);
  scene.add(nebulaField);

  // ---------------------------------------------------------------------------
  // SCENE 01: Opening Cosmic Rings (z = -2)
  // ---------------------------------------------------------------------------
  const portalGroup = new THREE.Group();
  portalGroup.position.set(0, 0.2, -2);
  scene.add(portalGroup);

  const ring1Geo = new THREE.TorusGeometry(6.8, 0.025, 10, 96);
  const ring2Geo = new THREE.TorusGeometry(5.1, 0.018, 10, 84);
  disposables.push(ring1Geo, ring2Geo);
  const portalRing1 = new THREE.Mesh(ring1Geo, cyanGlowMat);
  const portalRing2 = new THREE.Mesh(ring2Geo, starlightMat);
  portalGroup.add(portalRing1, portalRing2);

  // ---------------------------------------------------------------------------
  // SCENE 02: About Observatory — Glowing Particle Cloud & Curved HUD Arcs (z = -28)
  // ---------------------------------------------------------------------------
  const aboutGroup = new THREE.Group();
  aboutGroup.position.set(-2.5, 0.4, -28);
  scene.add(aboutGroup);

  const haloPointCount = isMobile ? 220 : 480;
  const haloPts = new Float32Array(haloPointCount * 3);
  for (let i = 0; i < haloPointCount; i++) {
    const phi = Math.acos(2 * Math.random() - 1);
    const theta = Math.random() * Math.PI * 2;
    const r = 2.6 + (Math.random() - 0.5) * 0.9;
    haloPts[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    haloPts[i * 3 + 1] = r * Math.cos(phi) * 1.15;
    haloPts[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
  }
  const haloCloudGeo = new THREE.BufferGeometry();
  haloCloudGeo.setAttribute('position', new THREE.BufferAttribute(haloPts, 3));
  const haloCloudMat = new THREE.PointsMaterial({
    size: 0.16,
    map: starTex,
    transparent: true,
    opacity: 0.65,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    color: '#6bb8ff',
  });
  disposables.push(haloCloudGeo, haloCloudMat);
  const aboutCloud = new THREE.Points(haloCloudGeo, haloCloudMat);
  aboutGroup.add(aboutCloud);

  const hudArcGeo = new THREE.TorusGeometry(4.4, 0.02, 8, 64, Math.PI * 0.85);
  disposables.push(hudArcGeo);
  const hudArc1 = new THREE.Mesh(hudArcGeo, cyanGlowMat);
  const hudArc2 = new THREE.Mesh(hudArcGeo, starlightMat);
  hudArc2.rotation.z = Math.PI;
  aboutGroup.add(hudArc1, hudArc2);

  // ---------------------------------------------------------------------------
  // SCENE 03: Technical Skills — 7-Node Interactive Orbit Sphere (z = -56)
  // ---------------------------------------------------------------------------
  const skillsGroup = new THREE.Group();
  skillsGroup.position.set(0, 0.2, -56);
  scene.add(skillsGroup);

  const skillSphereGeo = new THREE.IcosahedronGeometry(0.36, 1);
  const skillRingGeo = new THREE.RingGeometry(0.54, 0.6, 28);
  disposables.push(skillSphereGeo, skillRingGeo);

  const skillMeshes = new Map<string, { mesh: THREE.Mesh; halo: THREE.Mesh; basePos: THREE.Vector3 }>();
  const orbitR = 4.5;

  worldConfig.skills.forEach((skill) => {
    const rad = (skill.orbitAngle * Math.PI) / 180;
    const pos = new THREE.Vector3(
      Math.cos(rad) * orbitR * skill.orbitRadius,
      skill.elevation * 4.4,
      Math.sin(rad) * orbitR * skill.orbitRadius
    );
    const mat = new THREE.MeshStandardMaterial({
      color: '#1e4280',
      emissive: '#2d5399',
      emissiveIntensity: 0.75,
      metalness: 0.4,
      roughness: 0.25,
    });
    disposables.push(mat);

    const mesh = new THREE.Mesh(skillSphereGeo, mat);
    mesh.position.copy(pos);

    const haloMat = new THREE.MeshBasicMaterial({
      color: '#6bb8ff',
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.48,
    });
    disposables.push(haloMat);
    const halo = new THREE.Mesh(skillRingGeo, haloMat);
    halo.position.copy(pos);
    halo.rotation.x = Math.PI / 2;

    skillsGroup.add(mesh, halo);
    skillMeshes.set(skill.id, { mesh, halo, basePos: pos });
  });

  const connPositions: number[] = [];
  worldConfig.skills.forEach((skill) => {
    const origin = skillMeshes.get(skill.id)?.basePos;
    if (!origin) return;
    skill.connections.forEach((targetId) => {
      const target = skillMeshes.get(targetId)?.basePos;
      if (!target) return;
      connPositions.push(origin.x, origin.y, origin.z, target.x, target.y, target.z);
    });
  });
  const connGeo = new THREE.BufferGeometry();
  connGeo.setAttribute('position', new THREE.Float32BufferAttribute(connPositions, 3));
  const connMat = new THREE.LineBasicMaterial({
    color: '#6bb8ff',
    transparent: true,
    opacity: 0.34,
  });
  disposables.push(connGeo, connMat);
  skillsGroup.add(new THREE.LineSegments(connGeo, connMat));

  // ---------------------------------------------------------------------------
  // SCENE 04: Projects — Glowing Perspective Horizon Grid & Holographic Slabs (z = -90)
  // ---------------------------------------------------------------------------
  const perspectiveGrid = new THREE.GridHelper(110, 44, '#6bb8ff', '#1a3569');
  perspectiveGrid.position.set(0, -3.6, -90);
  if (Array.isArray(perspectiveGrid.material)) {
    perspectiveGrid.material.forEach((m) => {
      m.transparent = true;
      m.opacity = 0.55;
      disposables.push(m);
    });
  } else {
    perspectiveGrid.material.transparent = true;
    perspectiveGrid.material.opacity = 0.55;
    disposables.push(perspectiveGrid.material);
  }
  disposables.push(perspectiveGrid.geometry);
  scene.add(perspectiveGrid);

  const slabGeo = new THREE.BoxGeometry(2.6, 3.8, 0.08);
  disposables.push(slabGeo);
  const projectSlabs = [-82, -90, -98].map((z, idx) => {
    const slab = new THREE.Mesh(slabGeo, idx === 1 ? cyanWireMat : cobaltMetalMat);
    slab.position.set(idx % 2 === 0 ? -4.8 : 4.8, 0.4, z);
    slab.rotation.y = idx % 2 === 0 ? 0.32 : -0.32;
    scene.add(slab);
    return slab;
  });

  // ---------------------------------------------------------------------------
  // SCENE 05 & 06: Journey Chrono Gates (z = -118 to -138)
  // ---------------------------------------------------------------------------
  const gateGeo = new THREE.TorusGeometry(4.6, 0.03, 8, 72);
  disposables.push(gateGeo);
  const gates = [-116, -126, -136].map((z, idx) => {
    const gate = new THREE.Mesh(gateGeo, idx === 1 ? cyanGlowMat : starlightMat);
    gate.position.set(0, 0.2, z);
    scene.add(gate);
    return gate;
  });

  // ---------------------------------------------------------------------------
  // SCENE 07: Contact — Converging Strands of Light into Central Column (z = -164)
  // ---------------------------------------------------------------------------
  const contactGroup = new THREE.Group();
  contactGroup.position.set(0, 0.2, -164);
  scene.add(contactGroup);

  const columnGeo = new THREE.CylinderGeometry(0.18, 0.18, 18, 16);
  const columnMat = new THREE.MeshBasicMaterial({
    color: '#6bb8ff',
    transparent: true,
    opacity: 0.42,
  });
  disposables.push(columnGeo, columnMat);
  const lightColumn = new THREE.Mesh(columnGeo, columnMat);
  contactGroup.add(lightColumn);

  const strandCount = 16;
  const strandCurves: THREE.Line[] = [];
  const strandMat = new THREE.LineBasicMaterial({
    color: '#6bb8ff',
    transparent: true,
    opacity: 0.48,
  });
  disposables.push(strandMat);

  for (let i = 0; i < strandCount; i++) {
    const angle = (i / strandCount) * Math.PI * 2;
    const rOuter = 9.5;
    const ySign = i % 2 === 0 ? 1 : -1;
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(Math.cos(angle) * rOuter, ySign * 5.2, Math.sin(angle) * rOuter),
      new THREE.Vector3(Math.cos(angle + 0.35) * 3.8, ySign * 2.2, Math.sin(angle + 0.35) * 3.8),
      new THREE.Vector3(Math.cos(angle + 0.7) * 0.3, ySign * 0.4, Math.sin(angle + 0.7) * 0.3),
    ]);
    const strandGeo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(36));
    disposables.push(strandGeo);
    const line = new THREE.Line(strandGeo, strandMat);
    contactGroup.add(line);
    strandCurves.push(line);
  }

  // ---------------------------------------------------------------------------
  // Continuous Camera Fly-Through Spline (01 Home -> 07 Contact)
  // ---------------------------------------------------------------------------
  const camCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.5, 13.5), // 01 Home
    new THREE.Vector3(2.8, 0.8, -16), // 02 About
    new THREE.Vector3(-0.8, 1.2, -45), // 03 Skills
    new THREE.Vector3(-1.8, 1.1, -76), // 04 Projects Grid
    new THREE.Vector3(1.2, 0.7, -108), // 05 Journey
    new THREE.Vector3(-1.0, 0.6, -134), // 06 Interests
    new THREE.Vector3(0, 0.5, -151), // 07 Contact Light Column
  ]);

  const lookCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.2, -4),
    new THREE.Vector3(-1.4, 0.3, -28),
    new THREE.Vector3(0, 0.2, -56),
    new THREE.Vector3(0, 0.0, -90),
    new THREE.Vector3(0, 0.2, -126),
    new THREE.Vector3(0, 0.2, -146),
    new THREE.Vector3(0, 0.2, -164),
  ]);

  const sceneTints = [
    { bg: new THREE.Color('#030816'), light: new THREE.Color('#6bb8ff'), density: 0.015 },
    { bg: new THREE.Color('#040b1f'), light: new THREE.Color('#7ec2ff'), density: 0.014 },
    { bg: new THREE.Color('#03091b'), light: new THREE.Color('#4f8dff'), density: 0.013 },
    { bg: new THREE.Color('#050e26'), light: new THREE.Color('#6bb8ff'), density: 0.012 },
    { bg: new THREE.Color('#040a1d'), light: new THREE.Color('#5ca4ff'), density: 0.014 },
    { bg: new THREE.Color('#030817'), light: new THREE.Color('#4f8dff'), density: 0.015 },
    { bg: new THREE.Color('#020612'), light: new THREE.Color('#9ad4ff'), density: 0.013 },
  ];
  const mixBg = new THREE.Color('#030816');
  const mixLight = new THREE.Color('#6bb8ff');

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

      const motion = reducedMotion ? 0 : 1;
      smoothPointerX += (pointerX * motion - smoothPointerX) * 0.06;
      smoothPointerY += (pointerY * motion - smoothPointerY) * 0.06;
      smoothYaw += (dragYaw - smoothYaw) * 0.08;
      smoothPitch += (dragPitch - smoothPitch) * 0.08;

      camCurve.getPointAt(smoothScroll, camPos);
      lookCurve.getPointAt(smoothScroll, lookTarget);

      camera.position.set(
        camPos.x + smoothPointerX * 1.1,
        camPos.y + smoothPointerY * 0.6,
        camPos.z - enterImpulse * 5.2
      );
      camera.lookAt(
        lookTarget.x + smoothPointerX * 0.35 + smoothYaw * 0.4,
        lookTarget.y + smoothPointerY * 0.25 + smoothPitch * 0.3,
        lookTarget.z
      );

      if (!reducedMotion) {
        starField.rotation.z = time * 0.01;
        nebulaField.rotation.z = -time * 0.007;

        portalRing1.rotation.z = time * 0.08;
        portalRing1.rotation.x = Math.sin(time * 0.16) * 0.22;
        portalRing2.rotation.y = time * 0.12;

        aboutCloud.rotation.y = time * 0.14;
        hudArc1.rotation.z = time * 0.2;
        hudArc2.rotation.z = -time * 0.16;

        skillsGroup.rotation.y = time * 0.12;

        projectSlabs.forEach((slab, idx) => {
          slab.position.y = 0.4 + Math.sin(time * 0.55 + idx * 1.4) * 0.28;
        });

        gates.forEach((g, idx) => {
          g.rotation.z = time * 0.08 * (idx % 2 === 0 ? 1 : -1);
        });

        contactGroup.rotation.y = time * 0.18;
      }

      skillMeshes.forEach(({ mesh, halo, basePos }, id) => {
        const isActive = activeSkillId === id;
        const targetScale = isActive ? 1.65 : 1.0;
        mesh.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.12);
        halo.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.12);
        const mat = mesh.material as THREE.MeshStandardMaterial;
        mat.emissive.set(isActive ? '#6bb8ff' : '#2d5399');
        mat.emissiveIntensity = isActive ? 1.8 : 0.75;
        mesh.position.y =
          basePos.y + (reducedMotion ? 0 : Math.sin(time * 0.9 + basePos.x) * 0.18);
        halo.position.y = mesh.position.y;
      });

      // Dynamic cosmic fog & light color transitions across scroll
      cosmicPoint.position.z = camera.position.z - 6;
      const scaled = smoothScroll * (sceneTints.length - 1);
      const idxA = Math.min(sceneTints.length - 1, Math.floor(scaled));
      const idxB = Math.min(sceneTints.length - 1, idxA + 1);
      const mix = scaled - idxA;
      const tA = sceneTints[idxA];
      const tB = sceneTints[idxB];

      mixBg.copy(tA.bg).lerp(tB.bg, mix);
      mixLight.copy(tA.light).lerp(tB.light, mix);

      (scene.background as THREE.Color).copy(mixBg);
      if (scene.fog instanceof THREE.FogExp2) {
        scene.fog.color.copy(mixBg);
        scene.fog.density = tA.density + (tB.density - tA.density) * mix;
      }
      cosmicPoint.color.copy(mixLight);

      renderer.render(scene, camera);
    },

    resize(newWidth, newHeight) {
      if (newWidth <= 0 || newHeight <= 0) return;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    },

    dispose() {
      disposables.forEach((item) => item.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    },
  };
}
