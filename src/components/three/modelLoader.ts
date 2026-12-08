import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import type { Model3DConfig } from '../../types/world';

export interface LoadedModelHandle {
  group: THREE.Group;
  dispose: () => void;
}

/**
 * Loads a custom GLB / GLTF 3D model, normalizes its scale & pivot center,
 * enables shadows, and returns a clean handle for disposal.
 */
export async function loadCustomGLTFModel(config: Model3DConfig): Promise<LoadedModelHandle | null> {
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

    // Normalize pivot center & scale to fit targetSize
    const box = new THREE.Box3().setFromObject(root);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const maxAxis = Math.max(size.x, size.y, size.z) || 1;
    const scale = config.targetSize / maxAxis;

    root.position.sub(center);
    const wrapper = new THREE.Group();
    wrapper.add(root);
    wrapper.scale.setScalar(scale);

    root.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
      }
    });

    return {
      group: wrapper,
      dispose: () => {
        wrapper.traverse((obj) => {
          if ((obj as THREE.Mesh).isMesh) {
            const mesh = obj as THREE.Mesh;
            mesh.geometry?.dispose();
            if (Array.isArray(mesh.material)) {
              mesh.material.forEach((m) => m.dispose());
            } else {
              mesh.material?.dispose();
            }
          }
        });
      },
    };
  } finally {
    dracoLoader?.dispose();
  }
}
