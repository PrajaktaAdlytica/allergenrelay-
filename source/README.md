# AllergenRelay website

Open index.html directly in Chrome or another modern browser. This is an offline, local concept website. No installation, account or hosted service is needed. The embedded assets, typefaces, Three.js bundle and project illustrations travel with that file.

## Heritage identity and carton tracking

The opening shot follows the printed carton on Line 03 before pulling back to show the factory. As you scroll, the same carton lifts off the belt and travels through the review, pricing and dispatch scenes. The original Panorama artwork and page layouts are preserved.

The carton is a fixed-size mesh. The camera moves relative to the carton along a rail, with a lens shift to reserve space for the copy. The same scroll position restores the same pose when ambient motion is held constant. Scrolling during the opening accelerates the pullback. Skip intro remains available. See Scene.md for the chapter plan and test scope.

The scene and shaders live in model.js. Directional shadows use a 1280 × 1280 depth texture. Window reflections depend on the viewing angle. The opening focus tracks the carton. The machinery uses separate glass, steel and paint finishes. The footer light warms with the sunset and the van casts a contact shadow under the axles. See controls.css for hover and focus behavior and glyphs.js for the shared navigation marks. The camera follows the same path with eased wheel input. Research.md describes the interaction references.

The artwork fills the viewport behind the site, including its navigation, review, and footer. Scroll to follow one printed carton from the conveyor to the delivery van. On narrow screens the carton travels near the top of the scene, with the reading surface fading out below it. Customers switches among three roles at fictional River Mill Foods. Stats describes the simulated case. Pricing separates a scoped pilot fee from a proposed annual rate.

## Explore

- Scroll the homepage, select Clean, Pack or Run and open the referenced source. Use the pause control for ambient motion. Follow the batch starts the optional guided tour. F opens cinema mode with WebGL 2. Escape exits cinema mode. The tour supports arrow keys and chapter buttons. With reduced motion the camera uses still views until you ask it to move. Browsers without WebGL 2 get rendered stills.
- Explore the demo opens the review queue. The homepage, full workbench and dialogs share the same state. In AR-041 compare LV-77 and PK-04. Reassign the reviewer, request the line record, mark it unresolved and confirm review of the discrepancy. Export the dossier. AR-042 stays open because the equipment register is undated. A review never authorizes product release.
- The resource library includes an annotated case and a records checklist. Use the print button or the PDFs in proof. The scorecard accepts the two workflows' counts for the same 40 cases. It renders a comparison only when counts and the reference totals agree.
- Pilot, contact and guided demo forms create local drafts. Use only fictional entries. Save a draft to download it or explicitly add a copy to the sample workspace. One copy per form is kept in memory. On the Sign in page, select Use a demo account to fill the sample email and password. Only the two fictional accounts work. No authentication or password reset service is connected. Sign in as Elena Vega for the sample director workspace and local event counts, or Maya Chen for the QA queue. No emails, records or counts are sent. Reload clears the tab state. Files saved by the visitor remain on their device.
- Pricing and evaluation targets are hypotheses. The prototype has no live accounts, model inference, plant connectors, production data or backend. Suggested findings are prewritten. No endorsements or pilot results are claimed.

## Editing

This version uses hash navigation so deep links and browser history work offline. For example, append #demo/AR-042, #products, #record-requirements or #tour. The body of the site is rendered in the browser. A short, bounded camera smoothing pass follows native scrolling. With reduced motion enabled it cuts to a stationary composition for each chapter instead.

- Edit journey.js for scene movement and panorama.css for floating layers. The underlying article sizes, workbench and responsive rules live in journey.css. Edit chapters.js for Customers, Stats and Pricing, home.js and home.css for the homepage, web.js and web.css for global navigation, resources and solutions, site.js and site.css for product and business pages. page.html, app.js, art.js and model.js cover the cinematic tour and 3D scene. review.html, review.js and review.css drive the shared workbench.
- Run python3 build.py from the extracted directory to rebuild index.html with the packaged WebGL bundle. The Python build uses the standard library. To modify the scene, use Node 22 or later, npm install, then npm run build.
- For browser QA, run npx playwright install chromium and npm test after installing dependencies. To refresh scene stills or product screenshots, run node fallback.cjs or node bench.cjs and then python3 build.py. Run npm run journey to check scroll positions, route coverage, role switching, keyboard operation and reduced motion. Optional node walk.cjs renders a 26-second silent capture of the opening and a continuous native scroll to the footer with FFmpeg on PATH.
- The proof folder contains representative Chromium screenshots at 1440 × 900 and 390 × 844 CSS pixels, printable resources and an example export. These dimensions are browser viewports. No physical device or Safari tests were run.

## Identity

The AR monogram pairs forest with cocoa. The formal wheat crest appears on sign-in. The compact mark appears on the site and in the 3D scene. The serif lettering uses Cormorant Garamond Bold. See brand/README.txt for color values and asset usage. Pistachio #C6DFA8, forest #193D30, cocoa #594334, blush #F2CDD4 and ivory #F8F8EF carry the brand. Orange is reserved for discrepancies. Archivo, DM Sans and JetBrains Mono set headings, body text and record identifiers. The factory backdrop, illustrated sets, hand-modeled 3D objects and mark come from the AllergenRelay project. Third-party font and Three.js licenses are included.

## Verification for this edition

See Scene.md and proof for screenshots and the checks performed. To repeat the projection, pixel visibility and compatibility checks run node continuity.cjs, node visibility.cjs and node probe.cjs from the extracted folder after installing dependencies.

The video is a stepped browser capture at 24 fps and 1024 × 640. It does not measure real-time playback. Frame rate depends on the browser, device and graphics hardware.

## Identity files

The site builds from the included SVGs. To redraw them, install fonttools and brotli for Python 3, then run python3 identity.py, node brand.cjs and python3 kit.py. The kit script expects an outputs directory two levels above the project. The copy of the monogram inside model.js supplies the WebGL geometry. Update that embedded SVG if the compact artwork changes. Run npm run build, node fallback.cjs, node bench.cjs and python3 build.py to refresh all embedded visuals. Use node brandcheck.cjs to validate the assets. The camera tests cover the animated pages. The separate authcheck.cjs verifies the standalone sign-in screen.
