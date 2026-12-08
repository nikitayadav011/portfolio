import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import type { Model3DConfig } from '../../types/world';

export interface LoadedModelHandle {
  group: THREE.Group;
  animations: THREE.AnimationClip[];
  size: THREE.Vector3;
  dispose: () => void;
}

/**
 * Loads a custom GLB / GLTF 3D model, normalizes its pivot (bottom-aligned or centered),
 * configures realistic shadows, preserves original textures/identity, and returns animations + disposal handle.
 */
export async function loadCustomGLTFModel(
  config: Model3DConfig,
  alignBottomToZero = false
): Promise<LoadedModelHandle | null> {
  if (!config.url) return null;

  const loader = new GLTFLoader();
  let dracoLoader: DRACOLoader | null = null;

  if (config.useDraco) {
    dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath(config.dracoDecoderPath);
    loader.setDRACOLoader(dracoLoader);
  }

  try {
    const gltf = await loader.loadAsync(config.url);
    const root = gltf.scene || gltf.scenes[0];
    if (!root) return null;

    // Measure original bounds before normalization
    const box = new THREE.Box3().setFromObject(root);
    const rawSize = new THREE.Vector3();
    const rawCenter = new THREE.Vector3();
    box.getSize(rawSize);
    box.getCenter(rawCenter);

    const maxAxis = Math.max(rawSize.x, rawSize.y, rawSize.z) || 1;
    const scale = config.targetSize / maxAxis;

    // Position model so X/Z are centered and Y is either bottom-grounded or vertically centered
    root.position.x = -rawCenter.x;
    root.position.z = -rawCenter.z;
    root.position.y = alignBottomToZero ? -box.min.y : -rawCenter.y;

    const wrapper = new THREE.Group();
    wrapper.add(root);
    wrapper.scale.setScalar(scale);

    root.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        mesh.frustumCulled = false;

        // Preserve original textures & identity while ensuring crisp glass/lens translucency if applicable
        const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
        materials.forEach((mat) => {
          if (mat && mat.name.toLowerCase().includes('glasses_1')) {
            const std = mat as THREE.MeshStandardMaterial;
            std.transparent = true;
            std.opacity = 0.24;
            std.roughness = 0.08;
            std.metalness = 0.1;
          }
        });
      }
    });

    const normalizedSize = rawSize.clone().multiplyScalar(scale);

    return {
      group: wrapper,
      animations: gltf.animations ?? [],
      size: normalizedSize,
      dispose: () => {
        wrapper.traverse((obj) => {
          if ((obj as THREE.Mesh).isMesh) {
            const mesh = obj as THREE.Mesh;
            mesh.geometry?.dispose();
            const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
            mats.forEach((m) => {
              if (!m) return;
              const std = m as THREE.MeshStandardMaterial;
              std.map?.dispose();
              std.normalMap?.dispose();
              std.roughnessMap?.dispose();
              std.metalnessMap?.dispose();
              m.dispose();
            });
          }
        });
      },
    };
  } finally {
    dracoLoader?.dispose();
  }
}
