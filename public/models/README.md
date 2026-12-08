# Custom 3D Model Directory (GLB / GLTF)

To integrate your own custom 3D model into **THE WORLD OF NIKKSS**:

1. Export your 3D asset as `.glb` (recommended, self-contained binary GLTF) or `.gltf`.
2. Place the file inside this folder, e.g.:
   `public/models/nikkss-core.glb`
3. Open `src/data/worldConfig.ts` and update `model3D`:
   ```ts
   model3D: {
     url: '/models/nikkss-core.glb',
     useDraco: false, // set true if your GLB uses Draco mesh compression
     dracoDecoderPath: 'https://www.gstatic.com/draco/versioned/decoders/1.5.7/',
     targetSize: 3.1,
   }
   ```
4. The Three.js engine automatically:
   - Centers and normalizes the model's bounding box to fit the stage.
   - Enables realistic shadow casting and receiving.
   - Connects mouse parallax, interactive drag rotation, and scroll-triggered transitions.
   - Falls back cleanly to the abstract titanium sculpture if loading fails.
