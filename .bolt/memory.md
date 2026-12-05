# Project memory

## Product intent & audience

- Project: "tienda_llama_3d_interactiva" — an interactive 3D store for end-users browsing products in 3D.
- Homepage features the real 3D llama model (`llama.glb`) rendered in a viewer.
- Includes a product catalog, product detail pages, checkout form (name, DNI, phone, address, cart total in soles), Yape payment receipt upload, and an admin page for managing products.
- Clicking a catalog product opens its detail page with the same shared 3D viewer — this is the confirmed flow for showcasing each product's `.glb`.

## Brand personality & voice

- Assistant communicates in Spanish; user writes in Spanish.

## Visual design & UX direction

- 3D llama on homepage: slow auto-rotation when idle, drag-to-rotate with mouse and touch.
- Zoom: mouse wheel over the viewer plus on-screen round +/− buttons in the viewer's top-right corner (touch-friendly), clamped with min/max limits.
- Studio lighting with a floor shadow for polish.
- Reusable product 3D viewer on every product detail page with the same interactions (drag-to-rotate, wheel zoom, +/− buttons, studio lighting/shadow).
- Catalog cards intentionally keep photos — many simultaneous WebGL viewers would be too slow; 3D viewers only on detail pages.
- Products without a `.glb` fall back to showing their photo inside the viewer; a `.glb` named to match the product image auto-activates the 3D model.
- Tuning knobs offered: model size, rotation speed, light positions.

## Decisions, constraints & rationale

- Llama model pipeline: download from cloud link → place in viewer → compress with Draco. Original `llama.glb` (~7 MB) compressed to ~1.1 MB; Draco decoder enabled in viewer.
- Large `.glb` upload workflow: cloud links (Drive/Dropbox/WeTransfer) with assistant handling download/compression.
- 3D viewer reuse confirmed: all product detail pages use the existing viewer; `.glb` files will be supplied per product via this flow.
- Expected `.glb` filenames (must match product image names for auto-activation): `tejido_llama.glb`, `tejid02.glb` (poncho), `tejidito01.glb` (cojines), `tejid03.glb` (sombrero), `mascaras.glb`, `llaveros.glb`, `billeteras.glb`, `mesa.glb`, `vinchas.glb`. Llama uses `llama.glb`.
- Photos can't be converted to 3D; viewer falls back to photo until a `.glb` exists per product.
- Performance constraint: one WebGL context per viewer, so no 3D viewers in catalog grid (offered as optional follow-up with perf warning).
- Project files at `/home/project/` root; hooks in `src/hooks/`, `@/` path aliases.
- Database exists and is wired to the store. Tables:
  - **products** (9 seeded items) — feeds catalog, detail pages, and admin page.
  - **orders** — customer checkout data (name, DNI, phone, address, items, total in soles); private.
  - **receipts** — Yape payment screenshots in private storage.
  - **admins** — controls admin-page access.
- Row-level security enabled; no cross-user read/delete.

## Open questions & assumptions

- Pending user feedback on 3D presentation: llama size, rotation speed, lighting placement.
- User plans to send `.glb` files (or download links) for the 9 products; accepted one at a time or in batches; each auto-activates once named correctly. Delivery method (cloud link vs. small zipped attachments) still to be seen.
- Offered optional catalog-card 3D viewers (with performance caveat) — awaiting decision.
- Offered optional DB features (order status like "atendido"/"entregado", sales stats, frequent-customer registry) — awaiting decision; DB otherwise considered complete.