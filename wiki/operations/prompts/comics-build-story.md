---
id: comics-build-story
title: Comic build, stage story
module: comics
runner: codex
skill: mtw-comic-story
idleMinutes: 90
params:
  - name: slug
    label: Issue slug (/comics/<slug>/)
    type: text
    required: true
  - name: build
    label: Build id
    type: text
    required: true
  - name: brief
    label: Story brief from Matt
    type: text
models:
  - runner: claude
    model: claude-opus-5-5
    effort: high
  - runner: codex
    model: gpt-6.1-sol
    effort: high
---

Read AGENTS.md, docs/authoring.md, scripts/comics/README.md and the local mtw-comic-story storytelling craft. Work in this independent comic repository, never a consulting-site checkout. Codex executes this procedure directly; it does not launch the saved Claude Code DSL or a nested Codex CLI.

Resolve the issue slug through site/src/data/comic-stories/index.ts. For a recovered or existing script, preserve its exact words unless the current brief explicitly requests changes. In particular, Agentic Systems build 20261015 is the recovered third rewrite, not its legacy illustrated archive.

Inspect Git status and current task ownership. Bind the ledger and review sheet under wiki/comics-library/records/<slug>-build-<build> to the actual source hash. Run the story-stage source, layout and audio-intent checks appropriate to an unillustrated draft; missing-art warnings are unfinished work, not completed artwork. Record actual exits and unresolved failures. Do not use a missing private website template or a historical check as a prerequisite or a current pass.

When the brief calls for writing, write the requested story through the existing comic format and re-run the affected checks. If a cold reader actually reviews the exact words, save its answers, evidence and confusions; otherwise coldRead stays null. Produce story-review.md from the exact current panels and balloons. Any source change invalidates a previous review/approval binding.

Leave story.status as awaiting-approval and story.approved null until the actual human decision. Report the story source/hash, scene and panel counts, checks actually run, unresolved confusions and the next story gate. Do not generate artwork or speech, infer human approval, publish, commit or push in this stage.
