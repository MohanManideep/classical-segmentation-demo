# Classical Image Segmentation Playground

An interactive, browser-based playground for exploring **classical (pre-deep-learning) image segmentation** algorithms. Everything runs client-side in a single HTML file: no build step, no backend.

## Features

- **Four segmentation algorithms**
  - **Thresholding**: intensity-based binarization with a manual cutoff or automatic **Otsu's method**
  - **Edge Detection**: 3×3 **Sobel** operator, shown as gradient magnitude or binary edges
  - **K-Means**: color clustering in RGB space (adjustable `K` and iteration count)
  - **Region Growing**: seed-based flood fill with a color tolerance and optional 8-connectivity
- **Preprocessing**: Gaussian blur (noise reduction) and a forced grayscale toggle
- **Image input**: upload your own image or use a built-in preset
  - Geometric shapes (high contrast)
  - Simulated coins (noisy overlap)
  - Continuous gradient
- **Side-by-side view** of the source and the segmented output
- **Export** the result as a PNG
- **"Semantic Gap" panel** explaining why handcrafted methods fall short and how deep learning addresses it

## Getting Started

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

> An internet connection is needed on first load, because Tailwind CSS is loaded from a CDN.

## How to Use

1. Pick a **preset** or click **Upload Image**.
2. Select an **algorithm** from the sidebar.
3. Optionally apply **blur** or **grayscale** preprocessing.
4. Tune the algorithm's parameters:
   - *Thresholding*: drag the cutoff slider, or switch to **Otsu's Auto**
   - *Edge Detection*: set the sensitivity and choose a visualization mode
   - *K-Means*: set `K` and max iterations, then click **Compute K-Means Clustering**
   - *Region Growing*: click on the source image to place a seed, then adjust the tolerance
5. Click **Export PNG** to save the output.

## Notes

- Uploaded images are downscaled to a maximum of **350 px** on the longest side to keep processing responsive.
- K-Means uses random centroid initialization, so results can vary between runs.

## Tech Stack

- HTML5 Canvas and vanilla JavaScript (all algorithms implemented from scratch)
- [Tailwind CSS](https://tailwindcss.com/) (via CDN)
