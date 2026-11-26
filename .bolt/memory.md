# Project memory

## Product intent & audience

- Project: "tienda_llama_3d_interactiva" — an interactive 3D store experience.
- Likely aimed at end-users browsing products in a 3D interactive environment.

## Brand personality & voice

- Assistant communicates in Spanish; user writes in Spanish.

## Visual design & UX direction

- 3D interactive experience is central to the product.
- Project uses a modern JS framework with `@/` path aliases (e.g. `@/hooks/` → `src/hooks/`).

## Decisions, constraints & rationale

- Dev environment expects project files at `/home/project/` root; files were nested too deeply (`tienda_llama_3d_interactiva/project/`) and had to be moved up.
- A duplicate root-level `hooks/` directory was a leftover and was removed; canonical hooks live in `src/hooks/`.
- Dependencies required installation after restructuring.
- Build verified error-free after fixes.

## Open questions & assumptions

- Specific framework, rendering library, and 3D tooling not yet confirmed.
- Full feature scope and product catalog details unknown.
- No explicit `.bolt/prompt` instructions provided yet.