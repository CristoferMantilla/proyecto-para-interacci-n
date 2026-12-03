# Project memory

## Product intent & audience

- Project: "tienda_llama_3d_interactiva" — an interactive 3D store experience.
- Aimed at end-users browsing products in a 3D interactive environment.
- Homepage previously featured a llama image with simulated 3D rotation (mouse drag, CSS/JS only).
- User now has a real 3D model (`llama.glb`) intended for the project; transitioning toward actual 3D rendering.

## Brand personality & voice

- Assistant communicates in Spanish; user writes in Spanish.

## Visual design & UX direction

- Project uses a modern JS framework with `@/` path aliases (e.g. `@/hooks/` → `src/hooks/`).
- Prior homepage llama image: `public/img/llama-3d.png` (PNG with transparency; square, ≥1000×1000 px, no embedded shadow/background; JPG discouraged).
- 3D asset handling: `.glb` models; large models (>20–30 MB) should be compressed before shipping to keep load times fast for visitors.

## Decisions, constraints & rationale

- Chat upload size limits: oversized `.glb` files can't be attached; agreed workflow is cloud link sharing (Google Drive / Dropbox / WeTransfer) with the assistant downloading, placing, and compressing the model as needed.
- Dev environment expects project files at `/home/project/` root; files were nested too deeply and had to be moved up.
- A duplicate root-level `hooks/` directory was removed; canonical hooks live in `src/hooks/`.
- Dependencies required installation after restructuring; build verified error-free after fixes.

## Open questions & assumptions

- 3D rendering library still unconfirmed (candidate for three.js/react-three-fiber, but not stated).
- Waiting on the user's cloud link to the `llama.glb`; final model size and compression needed unknown.
- Full feature scope and product catalog details unknown.