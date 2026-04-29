# TIPO Rau Củ Portfolio Site — Final Optimized Build

This package is ready for static deployment on GitHub Pages.

## What changed in this optimized final build

- Removed Google Drive runtime image loading. Images are now resolved to packaged local assets.
- Reduced scroll-animation workload by throttling pointer effects with `requestAnimationFrame`.
- Disabled heavier parallax / cursor / tilt effects on low-power devices, mobile, and `prefers-reduced-motion`.
- Lowered heavy filter / blur usage around animated ingredients.
- Kept the v5 structure and visual direction while improving runtime performance.
- Kept Concept 01 product-focused crop and the corrected corn asset mapping.

## Deploy to GitHub Pages

1. Unzip this package.
2. Upload all files to your repository root.
3. In GitHub, go to **Settings → Pages**.
4. Select the branch and root folder.
5. Open the GitHub Pages URL after deployment finishes.

No build step is required.

## Files

- `index.html`
- `styles.css`
- `app.js`
- `assets/`
- `.nojekyll`
- `README.md`

## Asset notes

The site uses local files inside `/assets`. Keep filenames unchanged if you replace images.

Key files:

- `assets/concept_01.png` — Concept 01 thumbnail image.
- `assets/13_corn_cob.png` — Corn/bắp/ngô image.
- `assets/01_tipo_bag_closed.png`
- `assets/02_tipo_bag_half_open.png`
- `assets/03_tipo_bag_fully_open.png`
- `assets/04_tipo_bag_exploded_open_burst.png`

## Performance notes

The animation still uses scroll-driven motion, ingredient hover, click-to-pin fact cards, and pack transition states. To keep it smooth on GitHub Pages and low-power devices, some secondary effects are reduced or disabled automatically.
