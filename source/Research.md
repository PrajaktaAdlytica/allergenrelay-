# AllergenRelay interaction notes

## Hover and focus

The carton already provides motion at the scale of the whole viewport. Pointer feedback stays inside the control that the visitor is about to activate. Labels, prices and record details remain visible before interaction.

- [Codrops button studies](https://tympanus.net/codrops/2021/02/17/ideas-for-css-button-hover-animations/) informed the clipped ink fill. The fill expands from the lower left of a primary button in 270 ms. Only the decorative layer is clipped so the focus outline remains visible.
- [Carbon motion guidance](https://carbondesignsystem.com/elements/motion/overview/) informed the short control responses. The product card rises 3 pixels and the arrow shifts 2 pixels. In the Crosswalk card, a point moves from the equipment alias toward the line. Reconciliation aligns two label proofs. QA Exceptions marks the reviewer. Audit Dossier separates the file from its stack.
- [web.dev on animation performance](https://web.dev/articles/animations-guide) informed the choice to translate the card separately from its scrolling parent. No animation changes the document position of the surrounding copy.
- [MDN on hover capability](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/hover) informed the fine pointer checks. Touch visitors can open any product with one tap. 
- [W3C on motion triggered by interactions](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html) informed the reduced motion path, which uses stationary views per chapter. The pause control stops ambient motion while retaining access to menus.

## Navigation references

The [Square navigation](https://mobbin.com/sites/sections/28c2f772-c177-4a07-82f5-96b0aefca614) and [Windsurf navigation](https://mobbin.com/sites/sections/470b9e24-1f97-401a-a182-2047c63b0253) previews on Mobbin were structural references for small utility icons above full-width art. These were still images. AllergenRelay uses its own stroke icons, drawn on a 24-unit grid, with the same symbols in the desktop and mobile menus and the footer. No third-party screen imagery or code was imported.
