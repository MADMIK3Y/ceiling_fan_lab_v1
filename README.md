# Ceiling Fan Lab

A tiny DIY engineering simulator: model how new ceiling layers affect ceiling fan blade clearance. Static HTML, CSS and JavaScript. No dependencies, accounts, backend or API keys.

## Run locally
Open `index.html` in your browser (macOS: `open index.html`).

## Start a Git repository
From this folder:

```sh
git init -b main
git add .
git commit -m "Build ceiling fan clearance simulator"
```

Create an empty public GitHub repository called `ceiling-fan-lab` (do not initialize with a README), then:

```sh
git remote add origin https://github.com/YOUR_USERNAME/ceiling-fan-lab.git
git push -u origin main
```

In GitHub, open Settings → Pages → Build and deployment → Deploy from a branch → `main` → `/ (root)` → Save. The published URL will appear there. No build step.

## Files
- `index.html`: inputs, metrics, diagram and documentation.
- `styles.css`: responsive visual design.
- `app.js`: pure calculations, input handling and SVG updates.
- `test.js`: seven Node.js calculation checks; run `node test.js` (optional; Node is not required to use the app).

## Calculation model
All dimensions are inches.

```
net_loss = foam + strapping + drywall - removed_material
finished_ceiling = starting_height - net_loss
blade_clearance = finished_ceiling - actual_blade_drop
nominal_foam_R = foam_thickness * R_per_inch
```

The starting height is measured to the existing finished surface, or to exposed framing if already stripped. Removed material should only be entered when measured to the old finished surface. The alternative removes the under-ceiling foam but holds other inputs constant; it does not claim thermal equivalence. Default starting height is an unverified example, 8 ft 6 in.

## Limitations
Planning aid only. Seven feet is a common blade clearance minimum, not proof of a compliant or safe installation. Verify fan instructions, structural support, electrical/thermal barrier details, other clearances and local requirements. R-values are illustrative, not product-specific. Diagram is schematic. No user data is stored.

Reference: [Hunter Fan measuring guide](https://www.hunterfan.com/pages/how-to-measure-a-ceiling-fan).
