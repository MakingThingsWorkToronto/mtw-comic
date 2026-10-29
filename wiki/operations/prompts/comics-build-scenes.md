---
id: comics-build-scenes
title: Comic build, stage scenes
module: comics
skill: mtw-comic-story
runner: codex
idleMinutes: 240
params:
  - name: slug
    label: Issue slug (/comics/<slug>/)
    type: text
    required: true
  - name: build
    label: Build id
    type: text
    required: true
  - name: scenes
    label: Scene ids (comma separated; empty = all)
    type: text
  - name: note
    label: Note from Matt's story approval
    type: text
models:
  - runner: claude
    model: claude-opus-5-5
    effort: high
  - runner: codex
    model: gpt-6.1-sol
    effort: high
---

Read AGENTS.md, docs/authoring.md, scripts/comics/README.md and the local mtw-comic-story and imagegen skills. Codex executes the scene steps directly in this repository using its native image_gen tool. Do not launch the saved Claude DSL, lane-run.mjs, codex_lane.mjs or another Codex merely to reach image generation; that nested CLI backend is not shipped here.

Resolve the slug and ledger wiki/comics-library/records/<slug>-build-<build>/state.json. Verify the exact current script/review and the actual approval of those words. A Studio workflow gate is evidence only when the real workflow run records approve-story with decision approve for this recovered review; inspect the actual run through /api/workflows/runs and /api/workflows/run/<runId>. Record its real run id, decision time and source/word binding in the ledger when transferring that approval. A procedure launch, note string, request to recover the build, or caller-supplied approve flag is not approval. If there is no actual matching approval, report the pending gate and make no provider call.

Run the existing preflight for this repo and stage. Inspect reuse, current cast references and the exact scene/box plan. Start with one real new composition and inspect it before any broader generation. If the current user authorizes parallel agent work, assign bounded independent scene/box lanes; the integrating writer still serializes story, catalogs, builds and browser checks.

For each requested scene, follow the maintained comic craft: exact frozen words and causal beats; a source-bound visual inventory with operator-facing devices/paper and speaker/face anchors; actual comic ink/colour/identity; responsive layouts; separate background, human, projected-agent and foreground planes with true alpha, transmission and occlusion; story-clock motion, earned Second Brain floors, pause/seek/replay and reduced motion. Use the native image tool for new art and edits. Retain each genuine tool result and every attempt under its declared canonical path with prompt/reference/output hashes. Do not manufacture a CLI receipt, thread id or success status to satisfy legacy adapters.

Inspect every returned image and changed responsive view yourself. Record actual pass/fail findings against its hash; correct an observed defect once and retain failed versions. Use the existing native comic import or Studio registration producer with genuine provenance, register every attempt, then bind only the selected matching artwork through the retained helpers. Keep current ledger scene/box statuses truthful. An absent file, unsupported importer input or failed gate is an exact reported blocker, not permission to reuse unrelated legacy pictures or mark the scene complete.

Place lettering from measured faces and the approved words, complete sound intent and reuse genuinely matching authorized saved speech. New paid speech remains separately authorized. Keep public ready:false until the new issue is actually ready; use the real local Studio authoring preview and coordinate any local-only preview repair instead of publishing an unfinished issue to make a check pass.

Run the affected scene gates and the real desktop/phone/reduced-motion frame review under the single browser/build slot. Inspect the frames and delivered mix; a source fixture is not playback or listening. Report each scene's generated, inspected, registered, bound and framed state and every unresolved box. Do not continue to issue acceptance after a failed scene. Do not publish, commit or push unless the current task separately authorizes those actions.
