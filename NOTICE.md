# Third-party notices

PhysicalGuard Studio bundles two third-party assets into the built Studio
(`dist/studio/`, served in production and in `npm run dev`). Their licenses
are listed here because neither asset's own package carries its license
text forward into a built, redistributed copy.

## Archivo font

- **Files**: `apps/studio/css/archivo-latin.woff2`, `apps/studio/css/archivo.OFL.txt`
- **License**: SIL Open Font License, Version 1.1
- **Copyright**: 2020 The Archivo Project Authors (https://github.com/Omnibus-Type/Archivo)
- **Full license text**: bundled verbatim at `apps/studio/css/archivo.OFL.txt`, and copied into every build at `dist/studio/css/archivo.OFL.txt`.

## MuJoCo physics engine (WebAssembly build)

- **Files**: `node_modules/@mujoco/mujoco/mujoco.js`, `node_modules/@mujoco/mujoco/mujoco.wasm`, copied into every build at `dist/studio/physics/mujoco.js` and `dist/studio/physics/mujoco.wasm`.
- **License**: Apache License, Version 2.0 (per the `@mujoco/mujoco` npm package's own `license` field).
- **Copyright**: DeepMind Technologies Limited. MuJoCo was open-sourced by DeepMind under Apache-2.0; see https://github.com/google-deepmind/mujoco for the project and full license text.
- **Note**: the `@mujoco/mujoco` npm package does not itself ship a `LICENSE` file, so the full Apache-2.0 text is not reproduced here; it is linked above at its authoritative upstream source instead of being pasted from memory.

## Everything else

All other source in this repository is the project's own. No other asset bundled into a build output is covered by a third-party license beyond ordinary npm `devDependencies`, which are build-time only and are never shipped into `dist/studio/`.
