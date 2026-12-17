# Making Things Work comics

Comic authoring tools and motion-comic demos with story data, layered art, lettering, music and saved speech.

[Open the project](https://comics.makingthings.work/) · [Headquarters of slop](https://www.makingthings.work/experiments/)

## Reproduce

With Node 24 or later:

```sh
npm --prefix site ci
npm --prefix apps/mtw ci
npm run dev
```

The launcher starts the comic reader at http://127.0.0.1:8900/ and Comic Studio at http://127.0.0.1:8901/. `npm run all` and `npm run studio` use the same foreground launcher. Ctrl+C stops only children that launcher started. Matching services already running from this repository are reused; a foreign service on either fixed port stops startup with an error. The MTW website workspace runs its own, separate Studio on http://127.0.0.1:8701/ from `C:/Code/MTW/mtw-website`; it reads that checkout's `wiki/workflows` and ledgers, so this repository's comic workflows, runs and approvals appear only on 8901. Check `/api/health`: its `repoRoot` names the checkout a Studio serves.

In VS Code, the **Comics: Studio + reader** Run and Debug configuration uses the same launcher and opens Studio once both services are ready. `npm run reader` runs the reader alone, including for Studio's Start Preview action.

Run `npm run build`, `npm test`, `npm run test:runtime` and `npm run test:launcher` for their respective checks. No provider account, sibling checkout, private wiki or MCP server is needed to run the existing demos. Open `claude` or `codex` in this root; [AGENTS.md](AGENTS.md) is the single instruction source, and CLAUDE.md loads it.

## Authoring

- Player and components: `site/src/components`, `site/public/scripts`.
- Authored content: `site/src/data/comic-stories`.
- Original images and catalog: `wiki/image-library`.
- Music, original audio, credits and measured beat profiles: `wiki/soundtrack-library`.
- Versioned craft, scripts and references: `.claude/skills` and `.codex/skills`.
- Casting, saved speech and exact-word approvals: `wiki/comics-library`. No new voice selection or approval is implied by this export.


Comic Studio manages this repository only. `scripts/comics/package-review.mjs` packages the Home voice-review inputs; `node scripts/comics/package-review.mjs --check` detects drift.

Studio contains Comics, Images, Soundtrack, the comic workflow and its local agent terminals. The consulting website's Journal, storage console, schedules and spend screens are excluded. The player contains only the comic shelf, readers, style lab and saved-voice review; its shared brand header links back to the other projects.

The active Agentic Systems source is the recovered Oct15 third rewrite: **10 scenes, 70 panels and 104 balloons**. It has no matching new artwork yet, so the reader holds it as `ready:false`. The previous illustrated source is archived in `wiki/comics-library/stories/agentic-systems-legacy-illustrated-20261027.json`; it is not a live substitute for this story.

Its restored build ledger and exact-word review are in `wiki/comics-library/records/agentic-systems-build-20261015/`. The story approval and cold-read result are still null, and no scene is marked complete. The earlier state, mismatched review and first-scene gate are preserved under `history/` as historical evidence.

In Studio, use the [**Resume issue 2 — recovered new comic** workflow](http://127.0.0.1:8901/m/workflows/agentic-systems-resume-20261015). A live run, `wf-20261216224057-4d85`, was started on 2026-12-16 and waits at that gate for Matt's approval; approve or reject there. It starts at the pending human story-review gate, then uses Codex for the remaining scene and check procedures before final acceptance. This is a resumable definition, not a fabricated earlier Studio run. Codex uses its native imagegen tool and this repository's comic helpers; the optional legacy Claude DSL and its unshipped nested CLI image backend are not required. See [the build protocol](scripts/comics/README.md).

Music retains its source licence and attribution in `wiki/soundtrack-library/sources.json`; the player displays its credit. Fonts retain their bundled licence notices. Third-party style reference scans and the consulting website’s private history are not bundled. Optional generation uses your own provider credentials from environment variables and requires explicit authorization.

## Deployment

Vercel runs the root `vercel.json` build command and serves `site/dist`. The .claude/.codex sources and native libraries are in Git, while uploads exclude authoring-only data.

After deploying, run `npm run test:live -- https://comics.makingthings.work` to check every reader and its referenced scripts, images and audio, including raster variants and panel URLs created by the player. It also checks media content types. The same command accepts `http://127.0.0.1:8900` for local review. Playback scripts under `site/public/scripts` must remain in the upload; `.vercelignore` excludes only root authoring folders. The retained paper tile is used; optional grain masks with no retained source bytes are disabled.
