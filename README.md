# spiderverse-3d

[![Opening frame of the scene](https://beyond-the-spiderverse.vercel.app/previews/Opening.png)](https://beyond-the-spiderverse.vercel.app)

**Halation Junction** — an explorable, Spider-Verse-inspired 3D street scene rendered in the browser with Three.js and WebGL 2. **Live: https://beyond-the-spiderverse.vercel.app**

[Open the scene](https://beyond-the-spiderverse.vercel.app) · [Compare frames](https://beyond-the-spiderverse.vercel.app/compare.html)

Open **index.html** in a WebGL 2 browser. The entire scene runs from that single file, offline. A landscape window close to 3:2 reproduces the crop of the supplied photo. Wider windows show more of the street. The first step lifts the camera from the pavement.

## Explore

| Action | Keyboard and mouse |
| --- | --- |
| Walk | WASD or arrow keys |
| Look | Drag anywhere, or hold J and L to turn |
| Sprint | Hold Shift while moving |
| Jump | Space |
| Fly or return to walking | F |
| Ascend or descend in flight | E or Q |
| Zoom | Scroll |
| Return to the opening shot | R or 1 |
| Street views | 2 marquee, 3 courier, 4 crossing, 5 junction, 6 southbound, 8 market |
| Elevated views | 7 overpass, 9 suspended figure |
| Show controls | H |

On a touchscreen, drag on the left to walk and on the right to turn. The curved arrow resets the camera. Landscape orientation works best.

This is a frozen moment in an outdoor intersection. The people, bike, cars and train hold their poses. Rain, haze, light, print grain and sprint strokes change over time. The walkable area covers the roads and sidewalks. Buildings are exterior sets, the shop interiors are illustrations and the elevated tracks can be inspected in flight. The distant skyline is scenery.

## Reference and art direction

The supplied 679 × 452 frame sets the composition. The adjacent street shots around 2:27 in [Sony’s trailer](https://beyondthespiderverse.movie/video/teaser_trailer.mp4) informed the support structure, cart and bike. The [chase excerpt](https://x.com/cbmshots/status/2129872720481616056) informed the sprint streaks. The [ink sequence](https://x.com/spidermanshots/status/2129854158442238074) informed the broken edges and warmer west tunnel. The [official trailer post](https://x.com/spiderverse/status/2129848522300363182) provided another look at the cyan and magenta rim lighting. Store names, ads, people and the surrounding layout are interpretations.

The supplied image lives in previews/Reference.jpg for the comparison page only. The viewer generates its own geometry, poster art, noise, lights and shadow maps. No trailer images or video are sampled by its shaders. Keep compare.html beside the previews folder to use the comparison.

## Build and check

Use Node.js and npm. Run `npm ci` and `npm run build` to rebuild the standalone viewer. Three.js is bundled with its license. No server is required.

- `npm test` opens the built HTML in Chrome, checks each viewpoint, tests keyboard, drag, simulated touch and reset, exercises the walk and flight controls, and saves stills and [test results](previews/checks.json). The connectivity check samples a 20 cm grid at standing height. Its area estimate excludes collision volumes. The short frame timing is a smoke test on the recorded GPU.
- `node tools/preview.mjs 1358 904 0 2 6` captures selected zero-based views in .scratch.
- `node tools/reel.mjs --stills` checks the camera path. `node tools/reel.mjs` writes a silent 20-second H.264 tour to previews/Flight.mp4 using FFmpeg. The video is too large for the repository and is not committed. The tour uses a scripted camera path in the real scene, with fixed rendering times.
- The browser scripts default to Chrome on macOS. Set the CHROME environment variable to a Chromium executable on other systems.

## Scene layout

The camera starts at (0, 0.09, 0) metres looking along negative Z with a 0.285 radian upward tilt. Positive X is screen right and positive Y is up. The ground is the XZ plane.

| Source | Responsibility |
| --- | --- |
| src/main.js, src/viewer.html | Input, lens, nine positions and the render loop |
| src/navigation.js | Ground collision and overhead clearances |
| src/geometry.js | Batched mesh construction, local transforms, collision volumes and glows |
| src/subjects.js, src/crowd.js | Motorcycle, rider, suspended figure and pedestrians |
| src/district.js, src/street.js, src/upper.js | Viaducts, marquee, shopfronts, street props, vehicles and train |
| src/graphics.js | Procedural atlas with original posters, window bays and signs |
| src/render.js | Planar reflection, lighting sprites, atmosphere, rain and bloom |
| src/ink.glsl, src/road.glsl, src/print.glsl | Surface shading, wet pavement, shadow texture, color separation, ink and speed lines |

When changing a building or prop, keep its collision and contact shadow aligned with its mesh. Rebuild before testing. Check the opening frame in compare.html, then inspect the alternate views for intersections, clipped signs and lighting changes.

## Deploy

The site is static. `vercel.json` skips the install and build steps. `.vercelignore` is an allowlist: only `index.html`, `compare.html`, `previews/Opening.png`, `previews/Reference.jpg` and `LICENSE` are uploaded. Sources, tooling, test stills and test results are not uploaded.

```bash
npm run build   # refresh index.html after changing src/
vercel --prod
```

## License

The code in this repository is released under the [MIT License](LICENSE). Three.js is bundled under its own MIT license. The reference frame in previews/Reference.jpg and the Spider-Verse characters and imagery it depicts belong to their respective owners and are not covered by this license.
