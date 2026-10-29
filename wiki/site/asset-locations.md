---
id: "wiki:site/asset-locations"
kind: "knowledge"
title: "Comic asset locations"
load_when: "Saving, importing or registering comic artwork, recordings, story data or review evidence."
themes: ["images", "audio", "comics", "operations"]
keywords: ["canonical home", "register", "comic assets", "integration copy"]
relations: []
---
# Comic asset locations

Every path here is relative to this independent comics repository.

| Artifact | Canonical home |
|---|---|
| Comic masters, cast references, planes, crops and visual evidence | `wiki/image-library/` |
| Comic music, effects, ambience, speech and audio receipts | `wiki/soundtrack-library/` |
| Cast, scripts, storyboards, build state, reviews and approvals | `wiki/comics-library/` |
| Comic procedures, templates and workflow definitions | `wiki/operations/`, `wiki/workflows/` |

The wiki contains comic artifacts and their authoring contracts. Consulting-site experience records, Journal content and unrelated website artwork do not belong here. Library folders are ordinary local directories, not links into another checkout or its archive. Original path strings in retained comic receipts are provenance, not a requirement to access that original machine.

Before producing media, check reuse and run `node scripts/assets/check-asset-destination.mjs image <path>` or `audio <path>`. Save new versions and preserve original bytes. Register images with `node apps/mtw/cli/mtw.mjs register image <path...>`; soundtrack and comic projections use their maintained local producers. Catalog files are generated output.

The site holds deployment integration copies. Bind them to their current canonical sources; a missing illustration must not be repaired by substituting an older story. Temporary packets and provider caches are unfinished until their exact outputs reach the appropriate library and registration succeeds.

Studio runs on http://127.0.0.1:8901 and the comic preview on http://127.0.0.1:8900. Browsing, editing and registration code belongs in `apps/mtw/`; the wiki contains data. Runtime logs and state stay ignored under the app's state folder. Do not save root-level build/deploy logs or copy another website's wiki into this project.
