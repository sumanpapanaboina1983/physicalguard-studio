# Third-party notices

PhysicalGuard Studio bundles third-party assets into the built Studio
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

## Three.js

`apps/studio/js/three.min.js` carries the MIT license.

Copyright 2010-2023 Three.js Authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
