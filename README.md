# Classical Image Segmentation Playground

An interactive, browser-based playground for exploring **classical (pre-deep-learning) image segmentation** algorithms. Everything runs client-side: no backend, and no internet connection needed once the page is loaded.

**Live demo:** <https://mohanmanideep.github.io/classical-segmentation-demo/>

## Features

- **Six segmentation algorithms**
  - **Thresholding**: binarization with a manual cutoff, automatic **Otsu's method**, or **adaptive (local mean − C)** thresholding, plus a live **intensity histogram** (click it to set the cutoff)
  - **Edge Detection**: 3×3 **Sobel** operator, shown as gradient magnitude or binary edges
  - **Canny Edges**: Gaussian smoothing → Sobel → non-maximum suppression → double threshold → hysteresis, with a view of each stage
  - **K-Means**: color clustering in RGB space with **k-means++** initialization, live updates and a convergence status
  - **Region Growing**: seed-based flood fill with a color tolerance and optional 8-connectivity
  - **Watershed**: marker-based flooding of the gradient landscape, shown as region colors, mean colors or boundaries
- **Preprocessing**: Gaussian blur (noise reduction) and a forced grayscale toggle
- **Image input**: upload your own image or use a built-in preset
  - Geometric shapes (high contrast)
  - Simulated coins (noisy overlap)
  - Continuous gradient
- **Side-by-side view** of the source and the segmented output
- **Output opacity slider** to blend the segmentation over the source image
- **Mouse and touch** support for picking region-growing seeds
- **Modern interface**: light and dark themes with a toggle in the header (follows your system setting until you pick one; the choice is remembered), the Geist typeface, icon tabs, segmented controls and filled sliders
- **Export** the result as a PNG
- **"Semantic Gap" panel** explaining why handcrafted methods fall short and how deep learning addresses it

## Getting Started

Use the [live demo](https://mohanmanideep.github.io/classical-segmentation-demo/), or run it locally:

1. Clone the repository:
   ```bash
   git clone https://github.com/MohanManideep/classical-segmentation-demo.git
   cd classical-segmentation-demo
   ```
2. Open `index.html` in a modern browser.
   - Or serve it locally:
     ```bash
     python3 -m http.server 8000
     ```
     then visit <http://localhost:8000>.

No install step is needed to use the app: the stylesheet is prebuilt in `css/tailwind.css`.

## How to Use

1. Pick a **preset** or click **Upload Image**.
2. Select an **algorithm** from the sidebar.
3. Optionally apply **blur** or **grayscale** preprocessing.
4. Tune the algorithm's parameters:
   - *Thresholding*: drag the cutoff slider, switch to **Otsu's Auto**, or pick **Adaptive** and set the block size and offset C
   - *Edge Detection*: set the sensitivity and choose a visualization mode
   - *Canny Edges*: set sigma and the low/high thresholds; use **Show Stage** to see each step of the pipeline
   - *K-Means*: set `K` and max iterations (updates live); click **Re-run with New Random Start** to try different initial centroids
   - *Region Growing*: click or tap the source image to place a seed, then adjust the tolerance
   - *Watershed*: adjust the marker threshold and minimum marker area; add blur to reduce over-segmentation
5. Use **Output Opacity** to compare the result against the source.
6. Click **Export PNG** to save the output.

## Notes

- Uploaded images are downscaled to a maximum of **350 px** on the longest side to keep processing responsive.
- K-Means uses a seeded random start, so results stay stable while you tweak settings; a re-run picks a new seed.
- Canny and watershed thresholds are in *intensity-step* units: a sharp jump of D gray levels gives a gradient of about D.

## Development

Styling uses [Tailwind CSS](https://tailwindcss.com/) v3, compiled ahead of time so the app works offline. Theme colors are CSS variables in `css/input.css` (light values under `:root`, dark values under `.dark`), exposed to Tailwind as semantic colors such as `bg-panel`, `text-muted` and `bg-accent` in `tailwind.config.js`. If you add or change Tailwind classes in `index.html` (including class strings in its JavaScript), rebuild the stylesheet:

```bash
npm install
npm run build:css    # or: npm run watch:css
```

Then commit the updated `css/tailwind.css`.

The [Geist](https://github.com/vercel/geist-font) fonts are bundled in `fonts/` (SIL Open Font License, see `fonts/OFL-Geist.txt`). To refresh them from the npm packages, run `npm run copy:fonts`.

## Deployment

The site is served by **GitHub Pages** from the `main` branch root (`.nojekyll` skips the Jekyll build). Pushing to `main` updates the live demo.

## Tech Stack

- HTML5 Canvas and vanilla JavaScript (all algorithms implemented from scratch)
- Tailwind CSS v3 (prebuilt, no CDN)
- Geist and Geist Mono fonts (bundled locally)
