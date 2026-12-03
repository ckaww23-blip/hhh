# BuildMyRig

A PC parts picker and budget builder. Choose every component yourself, or let the
auto-builder fill the remaining slots within your budget.

## What it does

- **Auto-complete build** — set a target budget ($400–$4,000) and the engine picks the
  highest-performing compatible parts: GPU and CPU get priority, then motherboard (matched
  to the CPU socket), memory (matched to the board), storage, case, and a PSU sized to the
  estimated draw plus 30% headroom.
- **Price comparison links** — every part links to Google Shopping, Amazon, and Newegg
  searches so you can check live offers before buying. Prices shown are indicative.
- **Demand data** — each part carries a 0–100 demand rating with sortable columns, plus a
  weekly top-8 list.
- **Value index** — estimated performance divided by price, surfaced as a per-part column
  and a whole-build metric.
- **Compatibility checks** — socket, memory type (DDR4/DDR5), PSU wattage headroom, and
  cooler requirements are validated as you build.
- **Shareable builds** — the current build is encoded in the URL hash, so "Share build
  link" copies a link that restores the exact configuration.

## Running it

Static site — no build step, no dependencies, no external requests.

```sh
python3 -m http.server 8000   # then open http://localhost:8000
```

Or just open `index.html` in a browser. To publish it, any static host works
(GitHub Pages: Settings → Pages → deploy from `main`).

## Catalog

`PARTS` in `app.js` holds the sample catalog (6 CPUs, 4 motherboards, 4 RAM kits, 6 GPUs,
3 SSDs, 4 PSUs, 3 coolers, 3 cases). Prices, demand ratings, and performance indices are
illustrative sample data — swap in live data by editing that array.
