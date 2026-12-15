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
  renderer.toneMappingExposure = 1.1;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#030614');
  scene.fog = new THREE.FogExp2('#030614', 0.0145);

  const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 260);

  // Midnight Navy + Electric Cyan + Subtle Violet Atmospheric Lighting
  const ambientLight = new THREE.AmbientLight('#8b5cf6', 0.55);
  scene.add(ambientLight);

  const keyLight = new THREE.DirectionalLight('#f8fafc', 1.35);
  keyLight.position.set(10, 16, 12);
  scene.add(keyLight);

  const cyanPoint = new THREE.PointLight('#22d3ee', 46, 75, 1.45);
  cyanPoint.position.set(0, 4, 2);
  scene.add(cyanPoint);

  const violetPoint = new THREE.PointLight('#8b5cf6', 44, 85, 1.45);
  violetPoint.position.set(-5, 5, -75);
  scene.add(violetPoint);

  // Shared Materials
  const darkMetalMat = new THREE.MeshStandardMaterial({
    color: '#09112b',
    metalness: 0.78,
    roughness: 0.26,
  });

  const cyanGlowMat = new THREE.MeshBasicMaterial({
    color: '#22d3ee',
    transparent: true,
    opacity: 0.52,
  });

  const violetWireMat = new THREE.MeshBasicMaterial({
    color: '#8b5cf6',
    wireframe: true,
    transparent: true,
    opacity: 0.18,
  });

  const violetLineMat = new THREE.MeshBasicMaterial({
    color: '#a78bfa',
    transparent: true,
    opacity: 0.36,
  });

  const disposables: Array<{ dispose: () => void }> = [
    darkMetalMat,
    cyanGlowMat,
    violetWireMat,
    violetLineMat,
  ];

  // ---------------------------------------------------------------------------
  // LAYER 1 & 2: Midnight Navy Starfield & Violet-Cyan Nebula (z = +22 to -168)
  // ---------------------------------------------------------------------------
  const starCount = isMobile ? 480 : 1200;
  const starPos = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i += 1) {
    starPos[i * 3] = (Math.random() - 0.5) * 68;
    starPos[i * 3 + 1] = (Math.random() - 0.5) * 38;
    starPos[i * 3 + 2] = 22 - Math.random() * 190;
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  const starTex = createGlowTexture('rgba(248,250,252,1)', 'rgba(34,211,238,0.45)');
  const starMat = new THREE.PointsMaterial({
    size: isMobile ? 0.28 : 0.22,
    map: starTex,
    transparent: true,
    opacity: 0.8,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    color: '#f8fafc',
  });
  disposables.push(starGeo, starTex, starMat);
  const starField = new THREE.Points(starGeo, starMat);
  scene.add(starField);

  const nebulaCount = isMobile ? 140 : 340;
  const nebulaPos = new Float32Array(nebulaCount * 3);
  for (let i = 0; i < nebulaCount; i += 1) {
    nebulaPos[i * 3] = (Math.random() - 0.5) * 46;
    nebulaPos[i * 3 + 1] = (Math.random() - 0.5) * 26;
    nebulaPos[i * 3 + 2] = 16 - Math.random() * 180;
  }
  const nebulaGeo = new THREE.BufferGeometry();
  nebulaGeo.setAttribute('position', new THREE.BufferAttribute(nebulaPos, 3));
  const nebulaTex = createGlowTexture('rgba(139,92,246,0.75)', 'rgba(34,211,238,0.2)');
  const nebulaMat = new THREE.PointsMaterial({
    size: isMobile ? 1.1 : 0.95,
    map: nebulaTex,
    transparent: true,
    opacity: 0.3,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    color: '#8b5cf6',
  });
  disposables.push(nebulaGeo, nebulaTex, nebulaMat);
  const nebulaField = new THREE.Points(nebulaGeo, nebulaMat);
  scene.add(nebulaField);

  // ---------------------------------------------------------------------------
  // SCENE 01: HOME — Cyan & Violet Orbital Rings + Wireframe Lattice (z = -2)
  // ---------------------------------------------------------------------------
  const portalGroup = new THREE.Group();
  portalGroup.position.set(0, 0.2, -2);
  scene.add(portalGroup);

  const ring1Geo = new THREE.TorusGeometry(6.8, 0.022, 10, 96);
  const ring2Geo = new THREE.TorusGeometry(5.2, 0.016, 10, 84);
  const latticeGeo = new THREE.OctahedronGeometry(3.3, 1);
  disposables.push(ring1Geo, ring2Geo, latticeGeo);

  const portalRing1 = new THREE.Mesh(ring1Geo, cyanGlowMat);
  const portalRing2 = new THREE.Mesh(ring2Geo, violetLineMat);
  const portalLattice = new THREE.Mesh(latticeGeo, violetWireMat);
  portalLattice.position.set(2.4, -0.3, -2.5);
  portalGroup.add(portalRing1, portalRing2, portalLattice);

  // ---------------------------------------------------------------------------
  // SCENE 02: ABOUT — Spatial Particle Shell & Telemetry Arcs (z = -28)
  // ---------------------------------------------------------------------------
  const aboutGroup = new THREE.Group();
  aboutGroup.position.set(-2.4, 0.3, -28);
  scene.add(aboutGroup);

  const haloPointCount = isMobile ? 190 : 420;
  const haloPts = new Float32Array(haloPointCount * 3);
  for (let i = 0; i < haloPointCount; i += 1) {
    const phi = Math.acos(2 * Math.random() - 1);
    const theta = Math.random() * Math.PI * 2;
    const r = 2.6 + (Math.random() - 0.5) * 0.85;
    haloPts[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    haloPts[i * 3 + 1] = r * Math.cos(phi) * 1.1;
    haloPts[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
  }
  const haloCloudGeo = new THREE.BufferGeometry();
  haloCloudGeo.setAttribute('position', new THREE.BufferAttribute(haloPts, 3));
  const haloCloudMat = new THREE.PointsMaterial({
    size: 0.15,
    map: starTex,
    transparent: true,
    opacity: 0.6,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    color: '#22d3ee',
  });
  disposables.push(haloCloudGeo, haloCloudMat);
  const aboutCloud = new THREE.Points(haloCloudGeo, haloCloudMat);

  const hudArcGeo = new THREE.TorusGeometry(4.3, 0.018, 8, 64, Math.PI * 0.85);
  disposables.push(hudArcGeo);
  const hudArc1 = new THREE.Mesh(hudArcGeo, cyanGlowMat);
  const hudArc2 = new THREE.Mesh(hudArcGeo, violetLineMat);
  hudArc2.rotation.z = Math.PI;
  aboutGroup.add(aboutCloud, hudArc1, hudArc2);

  // ---------------------------------------------------------------------------
  // SCENE 03: SKILLS — 7-Node Interactive Orbit & Neural Links (z = -58)
  // ---------------------------------------------------------------------------
  const skillsGroup = new THREE.Group();
  skillsGroup.position.set(0, 0.2, -58);
  scene.add(skillsGroup);

  const skillSphereGeo = new THREE.IcosahedronGeometry(0.36, 1);
  const skillRingGeo = new THREE.RingGeometry(0.54, 0.6, 28);
  disposables.push(skillSphereGeo, skillRingGeo);

  const skillMeshes = new Map<string, { mesh: THREE.Mesh; halo: THREE.Mesh; basePos: THREE.Vector3 }>();
  const orbitR = 4.6;

  worldConfig.skills.forEach((skill) => {
    const rad = (skill.orbitAngle * Math.PI) / 180;
    const pos = new THREE.Vector3(
      Math.cos(rad) * orbitR * skill.orbitRadius,
      skill.elevation * 4.4,
      Math.sin(rad) * orbitR * skill.orbitRadius
    );
    const mat = new THREE.MeshStandardMaterial({
      color: '#12224d',
      emissive: '#8b5cf6',
      emissiveIntensity: 0.65,
      metalness: 0.45,
      roughness: 0.24,
    });
    disposables.push(mat);

    const mesh = new THREE.Mesh(skillSphereGeo, mat);
    mesh.position.copy(pos);

    const haloMat = new THREE.MeshBasicMaterial({
      color: '#22d3ee',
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
    color: '#22d3ee',
    transparent: true,
    opacity: 0.34,
  });
  disposables.push(connGeo, connMat);
  skillsGroup.add(new THREE.LineSegments(connGeo, connMat));

  // ---------------------------------------------------------------------------
  // SCENE 04: PROJECTS — Cyan Perspective Horizon Grid & Hologram Slabs (z = -90)
  // ---------------------------------------------------------------------------
  const perspectiveGrid = new THREE.GridHelper(110, 44, '#22d3ee', '#151f45');
  perspectiveGrid.position.set(0, -3.5, -90);
  if (Array.isArray(perspectiveGrid.material)) {
    perspectiveGrid.material.forEach((m) => {
      m.transparent = true;
      m.opacity = 0.52;
      disposables.push(m);
    });
  } else {
    perspectiveGrid.material.transparent = true;
    perspectiveGrid.material.opacity = 0.52;
    disposables.push(perspectiveGrid.material);
  }
  disposables.push(perspectiveGrid.geometry);
  scene.add(perspectiveGrid);

  const slabGeo = new THREE.BoxGeometry(2.5, 3.6, 0.08);
  disposables.push(slabGeo);
  const projectSlabs = [-82, -90, -98].map((z, idx) => {
    const slab = new THREE.Mesh(slabGeo, idx === 1 ? violetWireMat : darkMetalMat);
    slab.position.set(idx % 2 === 0 ? -4.8 : 4.8, 0.4, z);
    slab.rotation.y = idx % 2 === 0 ? 0.32 : -0.32;
    scene.add(slab);
    return slab;
  });

  // ---------------------------------------------------------------------------
  // SCENE 05: JOURNEY — Chrono Alignment Gates (z = -116 to -130)
  // ---------------------------------------------------------------------------
  const gateGeo = new THREE.TorusGeometry(4.5, 0.024, 8, 72);
  disposables.push(gateGeo);
  const gates = [-116, -124, -132].map((z, idx) => {
    const gate = new THREE.Mesh(gateGeo, idx === 1 ? cyanGlowMat : violetLineMat);
    gate.position.set(0, 0.2, z);
    scene.add(gate);
    return gate;
  });

  // ---------------------------------------------------------------------------
  // SCENE 06: CONTACT — Converging Cyan & Violet Strands into Light Core (z = -152)
  // ---------------------------------------------------------------------------
  const contactGroup = new THREE.Group();
  contactGroup.position.set(0, 0.2, -152);
  scene.add(contactGroup);

  const columnGeo = new THREE.CylinderGeometry(0.16, 0.16, 17, 16);
  const columnMat = new THREE.MeshBasicMaterial({
    color: '#22d3ee',
    transparent: true,
    opacity: 0.4,
  });
  disposables.push(columnGeo, columnMat);
  const lightColumn = new THREE.Mesh(columnGeo, columnMat);
  contactGroup.add(lightColumn);

  const strandCount = 16;
  const cyanStrandMat = new THREE.LineBasicMaterial({
    color: '#22d3ee',
    transparent: true,
    opacity: 0.46,
  });
  const violetStrandMat = new THREE.LineBasicMaterial({
    color: '#8b5cf6',
    transparent: true,
    opacity: 0.42,
  });
  disposables.push(cyanStrandMat, violetStrandMat);

  for (let i = 0; i < strandCount; i += 1) {
    const angle = (i / strandCount) * Math.PI * 2;
    const rOuter = 9.2;
    const ySign = i % 2 === 0 ? 1 : -1;
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(Math.cos(angle) * rOuter, ySign * 5.0, Math.sin(angle) * rOuter),
      new THREE.Vector3(Math.cos(angle + 0.35) * 3.8, ySign * 2.1, Math.sin(angle + 0.35) * 3.8),
      new THREE.Vector3(Math.cos(angle + 0.7) * 0.28, ySign * 0.4, Math.sin(angle + 0.7) * 0.28),
    ]);
    const strandGeo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(32));
    disposables.push(strandGeo);
    const line = new THREE.Line(strandGeo, i % 3 === 0 ? violetStrandMat : cyanStrandMat);
    contactGroup.add(line);
  }

  // ---------------------------------------------------------------------------
  // Continuous Camera Fly-Through Spline (01 Home -> 06 Contact)
  // ---------------------------------------------------------------------------
  const camCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.5, 13.5), // 01 Home
    new THREE.Vector3(2.6, 0.8, -16), // 02 About
    new THREE.Vector3(-0.7, 1.15, -46), // 03 Skills
    new THREE.Vector3(-1.6, 1.05, -76), // 04 Projects Grid
    new THREE.Vector3(1.1, 0.7, -108), // 05 Journey Gates
    new THREE.Vector3(0, 0.5, -138), // 06 Contact Core
  ]);

  const lookCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.2, -4),
    new THREE.Vector3(-1.3, 0.3, -28),
    new THREE.Vector3(0, 0.2, -58),
    new THREE.Vector3(0, 0.0, -90),
    new THREE.Vector3(0, 0.2, -124),
    new THREE.Vector3(0, 0.2, -152),
  ]);

  const sceneTints = [
    { bg: new THREE.Color('#030614'), light: new THREE.Color('#22d3ee'), density: 0.0145 },
    { bg: new THREE.Color('#05091b'), light: new THREE.Color('#8b5cf6'), density: 0.0135 },
    { bg: new THREE.Color('#030718'), light: new THREE.Color('#22d3ee'), density: 0.0125 },
    { bg: new THREE.Color('#060b1e'), light: new THREE.Color('#22d3ee'), density: 0.0115 },
    { bg: new THREE.Color('#050819'), light: new THREE.Color('#a78bfa'), density: 0.0135 },
    { bg: new THREE.Color('#020512'), light: new THREE.Color('#67e8f9'), density: 0.0125 },
  ];
  const mixBg = new THREE.Color('#030614');
  const mixLight = new THREE.Color('#22d3ee');

  let smoothScroll = 0;
  let smoothPointerX = 0;
  let smoothPointerY = 0;
  let smoothYaw = 0;
  let smoothPitch = 0;
  const camPos = new THREE.Vector3();
  const lookTarget = new THREE.Vector3();
  const tempScaleVec = new THREE.Vector3();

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
        camPos.x + smoothPointerX * 1.05,
        camPos.y + smoothPointerY * 0.55,
        camPos.z - enterImpulse * 4.8
      );
      camera.lookAt(
        lookTarget.x + smoothPointerX * 0.32 + smoothYaw * 0.38,
        lookTarget.y + smoothPointerY * 0.22 + smoothPitch * 0.28,
        lookTarget.z
      );

      if (!reducedMotion) {
        starField.rotation.z = time * 0.009;
        nebulaField.rotation.z = -time * 0.006;

        portalRing1.rotation.z = time * 0.08;
        portalRing1.rotation.x = Math.sin(time * 0.16) * 0.2;
        portalRing2.rotation.y = time * 0.11;
        portalLattice.rotation.y = -time * 0.1;
        portalLattice.rotation.x = time * 0.06;

        aboutCloud.rotation.y = time * 0.13;
        hudArc1.rotation.z = time * 0.18;
        hudArc2.rotation.z = -time * 0.14;

        skillsGroup.rotation.y = time * 0.11;

        projectSlabs.forEach((slab, idx) => {
          slab.position.y = 0.4 + Math.sin(time * 0.52 + idx * 1.35) * 0.26;
        });

        gates.forEach((g, idx) => {
          g.rotation.z = time * 0.08 * (idx % 2 === 0 ? 1 : -1);
        });

        contactGroup.rotation.y = time * 0.16;
      }

      skillMeshes.forEach(({ mesh, halo, basePos }, id) => {
        const isActive = activeSkillId === id;
        const targetScale = isActive ? 1.65 : 1.0;
        tempScaleVec.set(targetScale, targetScale, targetScale);
        mesh.scale.lerp(tempScaleVec, 0.12);
        halo.scale.lerp(tempScaleVec, 0.12);
        const mat = mesh.material as THREE.MeshStandardMaterial;
        mat.emissive.set(isActive ? '#22d3ee' : '#8b5cf6');
        mat.emissiveIntensity = isActive ? 1.85 : 0.68;
        mesh.position.y =
          basePos.y + (reducedMotion ? 0 : Math.sin(time * 0.9 + basePos.x) * 0.16);
        halo.position.y = mesh.position.y;
      });

      cyanPoint.position.z = camera.position.z - 6;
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
      cyanPoint.color.copy(mixLight);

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
