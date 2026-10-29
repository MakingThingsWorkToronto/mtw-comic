---
id: "wiki:site/image-library"
kind: "knowledge"
title: "Comic image library"
load_when: "Registering, reviewing, versioning or resolving this comic project's image assets."
themes: ["images", "comics", "studio"]
keywords: ["manifest.json", "comic art", "register image", "Studio Images"]
relations: [{"type":"depends_on","target":"wiki:site/asset-locations","reason":"Comic sources and deployment copies use the project's canonical asset homes."}]
---
# Comic image library

`wiki/image-library/` contains comic masters, character references, planes, crops and review evidence. The current catalog contains comic records only. This is not the consulting website's image collection and requires no external archive or sibling checkout.

Use Images at http://127.0.0.1:8901/m/images. Comic artwork is the default collection. Keep the shared project header, required fonts and their licences separate from artwork provenance.

Save native image bytes under `assets/`, and prompts, input bindings, hashes and factual reviews under `records/`. Every attempt is retained, including rejected variants. A generated file is not approval or a completed reader.

Register through `node apps/mtw/cli/mtw.mjs register image <path...>` or the comic batch producer. The underlying catalog producer remains `.claude/skills/mtw-raster-alternatives/scripts/portable-gallery/maintain_library.py`. It owns `manifest.json`, `data.js`, `README.md` and `all-files.html`; never hand-edit those projections. Registered provenance is immutable: save a new version when its findings change.

The reader uses integration copies under `site/public/comic/`. Preserve their source identities and encoding receipts. Review decoded desktop, phone and reduced-motion compositions in the actual reader; catalog registration and a file-existence check do not establish visual quality. Review evidence is stored as provenance rather than an artwork treatment.

Removal uses the Images module's exact-plan archive and maintained producer operation. Preserve sources, earlier versions, active receipts and human decisions. Routine repository cleanup does not authorize deleting comic artwork.
