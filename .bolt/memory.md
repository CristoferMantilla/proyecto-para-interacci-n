# Project memory

## Product intent & audience

- Project: "tienda_llama_3d_interactiva" — an interactive 3D store for end-users browsing products in 3D.
- Homepage features the real 3D llama model (`llama.glb`) rendered in a viewer.
- Includes a product catalog, checkout form (name, DNI, phone, address, cart total in soles), Yape payment receipt upload, and an admin page for managing products.

## Brand personality & voice

- Assistant communicates in Spanish; user writes in Spanish.

## Visual design & UX direction

- 3D llama on homepage: slow auto-rotation when idle, drag-to-rotate with mouse and touch.
- Zoom: mouse wheel over the viewer plus on-screen round +/− buttons in the viewer's top-right corner (touch-friendly).
- Zoom is clamped with min/max limits so the model never gets clipped or lost.
- Studio lighting with a floor shadow for polish.
- Tuning knobs offered: model size, rotation speed, light positions.

## Decisions, constraints & rationale

- Llama model pipeline: download from cloud link → place in viewer → compress with Draco. Original `llama.glb` (~7 MB) compressed to ~1.1 MB; Draco decoder enabled in viewer.
- 3D viewer dependencies installed (likely three.js-based).
- Large `.glb` upload workflow: cloud links (Drive/Dropbox/WeTransfer) with assistant handling download/compression.
- Project files at `/home/project/` root; hooks in `src/hooks/`, `@/` path aliases.
- Database already exists and is wired to the store. Tables:
  - **products** (9 seeded items: textiles, accessories) — feeds catalog and admin page.
  - **orders** — customer checkout data (name, DNI, phone, address, items, total in soles); private, protected from other visitors.
  - **receipts** — Yape payment screenshots in private storage (not publicly visible).
  - **admins** — controls admin-page access.
- Row-level security protections enabled; no cross-user read/delete.

## Open questions & assumptions

- Pending user feedback on 3D presentation: llama size, rotation speed, lighting placement.
- User was offered optional DB features (order status like "atendido"/"entregado", sales stats, frequent-customer registry) — awaiting decision; DB otherwise considered complete.