# Line 03 · continuous tracking study

Keep the existing Panorama art, copy, UI, colors and type. Follow lot L-248 without editorial cuts. The printed pack is 0.855 × 0.90 × 0.57 scene units. Keep its dimensions constant through the shot. These illustrative sets use different scales. The carton is the foreground guide throughout.

The DOM contains the native scroll chapters, artwork layers, one transparent WebGL canvas and existing navigation. One Three.js scene contains the workshop, printed pack, printer, trolley, pilot, forms, calculator and vehicle. One moving window key casts shadows. The post pass separates blueprint lines and the printed pack. Keep the previous 1280 square shadow map and 2.35 MP cap. No external runtime assets.

| Sequence | Camera and object | Material and lighting | Interaction and constraints |
| --- | --- | --- | --- |
| Opening | Track alongside the carton, pull up and back | Slight folded lip, grain and coating under a tall window | Skip and pause, preserve headline clearance |
| Clean / Pack / Run | Lift over the guard rail and follow the line | Satin enclosures, brushed steel and glass displays | Accordion, avoid the advancing text |
| Review and suite | Orbit the lot panel, turn across the central gap | Matte print against the original blueprint | Workbench and product links stay above canvas |
| Use cases and customers | Retreat to the printer and trolley | Black rubber, paper and steel | Role chooser changes the copy |
| Stats, method and price | Follow the pack past the records to the keys | Raking light on file edges | Stay alongside copy on desktop |
| Questions and dispatch | Descend toward the load deck and hold at footer | Sunset, panelled box body, inset windscreen and tire contact | Keep footer links accessible |

Portrait screens carry the pack in the existing clear strip above the text. Reduced motion uses stationary chapter compositions. Missing WebGL uses project-rendered posters. All original CSS and graphic assets stay in place. The three local typefaces, Three.js license, and source materials are packaged here.

## Verification

The existing layout styles, wordmark, favicon, fonts, illustrations and marketing content are unchanged. Three.js and local code provide all new geometry and procedural textures.

- Chromium rendered the desktop, tablet and portrait compositions. The 26-second clip steps through the same camera path at 24 frames per second. It includes the entire homepage from the intro to the bottom of the footer.
- The continuity test compared projected screen positions, optical size, rotation and camera location with time held constant. At 1440, 1280, 768 and 390 pixels, 5,089 forward samples had no blocked centers. Every fourth sample was replayed backward and matched. An independent visibility check sampled the material ID of the center pixel in the render buffer at 129 positions each for desktop and phone, with no occlusion by other objects at those samples. These checks cover the center, not every outer edge.
- The desktop and mobile interaction checks covered 32 routes, the simulated decision and export, local form validation and keyboard entry. The inner-page camera check sampled 186 positions at each size. A repeated test found a motion-setting change that was missed during rapid scrolling. The render loop now checks for a change as well as subscribing to the media event. The repeat test passed at both sizes. Forced context loss and WebGL-disabled launch produced static posters.
- Screen captures include 1440 × 900 and 390 × 844 page views, 768 × 1024 tablet shots and an opening detail at 1280 × 800. The dossier contains simulated records only.

## Render budget

A local Chromium software WebGL run at 1280 × 800 signaled ready at 453 ms. The first synchronized frame took 1998 ms including pending initialization work. Subsequent single-frame samples including GPU readback took 39–230 ms. Across six samples, the renderer reported 23–82 draws, 16,602–191,910 triangles including shadows, and eight textures. These are diagnostic samples on a software renderer. Hardware-accelerated frame rate, physical touch devices and Safari remain unmeasured.

After 14 slow frames the offscreen resolution can step down, with recovery after sustained faster frames. Navigation, headings and records retain their native resolution. The budget test simulates frame cadence and checks for camera drift through scale changes. The video was captured before the adaptive resolution and motion-setting guard were added. Its fixed timestep keeps the same full-quality camera path.
