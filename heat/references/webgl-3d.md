# Real-time 3D on a website

Read this when a page shows a real 3D model, or draws with three.js, React Three Fiber or WebGL. What the scene should *say*, and pictures that only look 3D, are in `studio-design.md` section 6. Read 31 December 2026.

Contents: 1 Is it worth it · 2 The model file · 3 Colour and light · 4 Drawing · 5 Loading · 6 Closing and failing · 7 React · 8 Checks · 9 Sources

## 1. Is it worth it

| The visitor needs to | Use |
| --- | --- |
| See it from one side, beautifully | A photo or a render |
| Turn it round | 24 to 36 rendered frames. Real glass, cloth and soft shadow for free, and it runs on any phone |
| Choose colours, open it, look anywhere, place it in a room | A real 3D model |

`WebGLRenderer` is still three.js's own advice for ordinary WebGL work. `WebGPURenderer` falls back to WebGL 2, but its authors call it experimental, and old shaders, `onBeforeCompile` and `EffectComposer` do not work in it. Choose it for a new project that needs what it adds, not by default.

## 2. The model file

- Ask for **glTF** (`.glb`). Open it in a glTF viewer before writing code, so you know whether a fault is in the file or in your page.
- **Never ship the file as exported.** Run it through glTF Transform: remove duplicates, turn repeated parts into instances, resize pictures, compress. In our test a jar with 72 studs went from 24.7 MB to 0.5 MB and from 74 draw calls to 3, and looked the same.
- **The download and the memory are different problems.** WebP and JPEG are small to send, but unpack fully on the graphics chip: a 2048 × 2048 picture takes about 22 MB there however small the file is. KTX2 stays packed.

| Three pictures | Download | Graphics memory |
| --- | --- | --- |
| PNG at 2048 | 24.7 MB | 67 MB |
| WebP at 1024 | 0.5 MB | 17 MB |
| KTX2 at 1024 | 3.6 MB | 4 MB |

  One product on a page: WebP. Many models, a room, or crashing phones: KTX2.
- **Only colour pictures are colour.** Bump, roughness and metal maps are data. Compressed as colour (sRGB), our matt clay turned shiny. Set them as linear, and use the better KTX2 mode (UASTC) for them.
- A plain colour is four numbers. Do not send a picture for it. Roughness maps can often be half the size of the colour map.

## 3. Colour and light

- **Metal and glass need something to reflect.** With only lamps in the scene, gold looks like brown plastic. Give the scene an environment map first, then one main light for direction, then stop.
- The plain grey studio that comes with three.js is a starting point. An environment made for the brand (one warm window, a dark floor) is what makes it look designed.
- **Choose tone mapping by eye, beside the real product.** The film-like curves (ACES, AgX) take the strength out of colours: AgX turned our terracotta pale pink. For a product whose colour must be right, start with `NeutralToneMapping`. Set `toneMapped: false` on flat labels and logos in the scene.
- Mark colour textures you load yourself as `SRGBColorSpace`. The glTF loader does this for you. If everything is washed out or too dark, look here before touching the lights.
- Several see-through objects inside each other sort wrongly. Draw back faces and front faces as separate meshes, or use rendered frames. Real glass (`transmission`) draws the scene again, so allow one such object.
- Still objects get their shadows and soft corners painted into a picture beforehand. Live shadows are for things that move.

## 4. Drawing

- Cost is mostly **pixels and draw calls**, not triangles. Cap the pixel ratio at 2: a phone asking for 3 draws more than twice the pixels for little gain.
- The same shape many times: `InstancedMesh`. Different shapes, one material: `BatchedMesh`. Share materials; every different one is another program to build.
- **Draw only when something changes.** A still product viewer should draw nothing at all. Draw again after a drag, a resize, a picture arriving, a colour change.
- Move by elapsed time, never by a fixed step per frame: screens run at 60, 90 and 120.
- Create no new vectors or objects inside the loop. Reading pixels back from the chip stops everything.

- A model that looks pale, hollow or lit from the wrong side is often being drawn inside out. Turning one axis of the camera upside down does this. Turn the positions instead.
- A canvas cut off in a straight line under or opposite a solid fixed bar is the browser skipping what it thinks is hidden. Making the bar 98% solid cured it in Chrome.
- A picture with a soft shadow around it often has a faint rectangle at its edge. Subtract the shadow level found at the edge, then fade the last tenth.

## 5. Loading

- Show the photo of the product first, at the same size and angle. The model replaces it when ready, so nobody watches a spinner and nobody without WebGL misses out.
- Load the 3D code only when the viewer is near or asked for.
- Before the first frame: `await renderer.compileAsync(scene, camera)`, then `renderer.initTexture()` one picture per frame. Otherwise the page freezes the moment the model appears.

## 6. Closing and failing

- **Removing an object frees nothing.** Dispose geometry, materials, **and every texture by itself**: disposing a material leaves its textures. Then environment maps, render targets, loaders, controls, the renderer. Without this, our viewer kept 67 MB more every time it was opened. Watch `renderer.info.memory`.
- Browsers keep only a limited number of graphics contexts and drop the oldest. Use one canvas for several viewers, or call `forceContextLoss()` when one closes.
- **Phones take the graphics away** when memory runs out or the page sits in the background. On `webglcontextlost` call `preventDefault()`, stop drawing and show the photo. On `webglcontextrestored` three.js sends your files again, but **anything you made by drawing is empty**: environment maps, render targets, simulations. Make them again, or the model comes back almost black.
- Test it: `renderer.forceContextLoss()`, wait, `renderer.forceContextRestore()`, compare the two pictures.

## 7. React

- Fast-changing values never go in state. Change the object in `useFrame` with the time difference.
- Building materials and geometry is slow, so hide things rather than remove and rebuild them. Load through `useLoader` so that a file is fetched once.
- `frameloop="demand"` for anything that rests.

## 8. Checks

- [ ] A drag turns it, and so do the arrow keys or two buttons. The page can still be scrolled past it with a thumb
- [ ] The words, price and buttons are HTML, and a text says what the model shows
- [ ] Nothing is drawn while it is still
- [ ] Opened and closed ten times: memory returns to the start
- [ ] Graphics lost and given back: the same picture
- [ ] Brand colours measured in a screenshot, not guessed
- [ ] Tried on a real mid-range phone for some minutes, warm. A computer's emulator proves nothing about speed or heat

## 9. Sources

In our own words. [three.js manual](https://threejs.org/manual/): colour, disposal, loading, transparency, drawing on demand, WebGPURenderer. [WebGL best practices](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices). [KTX artist guide](https://github.com/KhronosGroup/3D-Formats-Guidelines/blob/main/KTXArtistGuide.md). [React Three Fiber](https://r3f.docs.pmnd.rs/advanced/pitfalls). [glTF Transform](https://gltf-transform.dev/). The figures come from our own test on software graphics, so trust the sizes and counts, not the speeds.
