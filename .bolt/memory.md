# Project memory

## Product intent & audience

- Project: "tienda_llama_3d_interactiva" — an interactive 3D store experience for end-users browsing products in 3D.
- Homepage features the real 3D llama model (`llama.glb`) rendered in a viewer.

## Brand personality & voice

- Assistant communicates in Spanish; user writes in Spanish.

## Visual design & UX direction

- 3D llama on homepage: slow auto-rotation when idle, drag-to-rotate with mouse and touch.
- Zoom interaction added: mouse wheel over the viewer zooms in/out, plus on-screen round +/− buttons in the top-right corner of the viewer (touch-friendly for mobile).
- Zoom is clamped with min/max limits so the model never gets clipped or lost from view.
- Presentation setup: studio lighting with a floor shadow for visual polish.
- Candidate tuning knobs offered to user: model size, rotation speed, light positions.

## Decisions, constraints & rationale

- Llama model pipeline established: download from cloud link → place in viewer → compress with Draco.
- Original `llama.glb` (~7 MB from Google Drive) was compressed to ~1.1 MB with Draco; Draco decoder enabled in the viewer.
- 3D viewer dependencies already installed (likely three.js-based).
- Chat upload limits for large `.glb` files: workflow is cloud link sharing (Drive/Dropbox/WeTransfer) with assistant handling download and compression.
- Project files live at `/home/project/` root; canonical hooks in `src/hooks/`, `@/` path aliases in use.

## Open questions & assumptions

- Pending user feedback on 3D presentation: llama size, rotation speed, lighting placement.
- Full feature scope and product catalog details unknown.