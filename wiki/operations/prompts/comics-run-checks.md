---
id: comics-run-checks
title: Run comic story checks
module: comics
runner: codex
skill: mtw-comic-story
params:
  - name: story
    label: Issue
    type: text
    required: true
models:
  - runner: claude
    model: claude-sonnet-5-5
    effort: medium
  - runner: codex
    model: gpt-6.1-sol
    effort: medium
---

Read AGENTS.md, docs/authoring.md and the local comic-story checks reference. Codex runs this check procedure directly; the optional saved Claude DSL and a nested image CLI are not required. Check only this standalone comic repository.

Resolve the story parameter as a registered slug or authored story id. The current aliases are agentic-systems -> agentic and traditional-systems -> traditional; home, data-migrations and demo use their authored names. For all, resolve each registered issue. Resolve a future registered issue through index.ts rather than inventing a file path.

From site/, run node scripts/comic-story-check.mjs --story src/data/comic-stories/<resolved-source>.ts --require-art for an illustrated completion check, then node scripts/comic-story-check.mjs --registry --require-art. Registered standalone reader links and external HTTPS related-page links are valid; consulting website templates are not prerequisites. If the requested issue is an unillustrated draft, report its missing art as unfinished, not a passed completion check.

From the root run npm test, npm run test:runtime, node site/scripts/build-comics-library.mjs and node .claude/skills/mtw-soundtrack/scripts/comic-audio.mjs check. Use one coordinated build/browser slot for any required current build and actual playback. npm run test:live -- <origin> checks delivered media including runtime-created URLs.

Report actual commands/exits and each error with its story, scene and panel. Preserve distinctions between source validation, registration, image decode, native playback, listening and human approval. This procedure performs no generation, approval, publication, commit or push, and a failure prevents the workflow's acceptance gate.
