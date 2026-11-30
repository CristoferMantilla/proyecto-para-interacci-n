# Project memory

## Product intent & audience

- Project: "tienda_llama_3d_interactiva" — an interactive 3D store experience.
- Aimed at end-users browsing products in a 3D interactive environment.
- Homepage features a llama image with a simulated 3D rotation effect (mouse drag), not actual 3D rendering.

## Brand personality & voice

- Assistant communicates in Spanish; user writes in Spanish.

## Visual design & UX direction

- Project uses a modern JS framework with `@/` path aliases (e.g. `@/hooks/` → `src/hooks/`).
- Homepage llama image: located at `public/img/llama-3d.png`.
- Recommended image format: PNG with transparent background (WebP with transparency also acceptable).
- Image guidelines: square, high resolution (≥1000×1000 px), llama cropped to fill canvas, front or 3/4 view facing left.
- Page automatically adds shadow; source image should not include embedded shadow or background.
- JPG is discouraged (no transparency support).

## Decisions, constraints & rationale

- Dev environment expects project files at `/home/project/` root; files were nested too deeply and had to be moved up.
- A duplicate root-level `hooks/` directory was removed; canonical hooks live in `src/hooks/`.
- Dependencies required installation after restructuring.
- Build verified error-free after fixes.

## Open questions & assumptions

- Framework confirmed as Vite + React.
- Specific 3D/rendering library still unconfirmed; current "3D" effect is CSS/JS-based image rotation.
- Full feature scope and product catalog details unknown.
- No explicit `.bolt/prompt` instructions provided yet.