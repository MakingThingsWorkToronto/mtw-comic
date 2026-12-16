---
id: "wiki:site/comic-story"
kind: "knowledge"
title: "Comic Story (Comic B)"
load_when: "Writing, revising, lettering or checking a Comic B issue: premise, cast, naming, style, where it runs and its production gates."
themes: ["comics", "site"]
keywords: ["comic b", "cast", "hockey names", "villains", "balloons", "lettering", "kalam", "teal borders", "issues"]
routes: ["/comics/*", "/home-b", "/agentic-systems-b", "/traditional-systems-b", "/data-migrations-b"]
relations: [{"type":"depends_on","target":"wiki:site/comic-story-world","reason":"Every story is anchored in the world, timeline and cast introductions recorded there."}]
---
# Comic Story (Comic B)

## Second comic recovery and resume

The latest “The keys to production” script was recovered on 29 October 2026 with SHA-256 `59e22d7231b28199294dcf9066d8194507bbb624da1c58aea462de39d8704c9e`: 10 scenes, 70 panels, 104 balloons and 20 phone sheets. Matching finished artwork was not found. The older illustrated 21-scene version is preserved as an archive and does not represent this script's progress.

The [restored build record](../comics-library/records/agentic-systems-build-20261015/state.json) retains the actual pending story approval, with a fresh complete [story review](../comics-library/records/agentic-systems-build-20261015/story-review.md). Historical receipts remain under its `history/` folder. The [resume workflow](../workflows/agentic-systems-resume-20261015.json) starts at that human decision and uses Codex for subsequent scene and verification operations. No approval or completed scene is inferred from recovery.

Run `npm run studio` in the independent comics repo to start its reader on 8900 and Studio on 8901; VS Code's “Comics: Studio + reader” play configuration uses the same paired launcher. The editor previews this repo's reader and its production links target `comics.makingthings.work`. The [copy-paste completion goal](../../docs/goals/complete-second-comic.txt) preserves the recovery inputs, remaining work and approval boundary. The unfinished issue stays `ready: false` until its new artwork and reader have actually passed acceptance.

## Branded borders and margins

All comics use brand teal `#1a9ba1` for panel frames, gutters, inset separator bands and page margins, including loaders, desktop, phone and fallback views. White, off-white and sampled paper are never used for these surfaces. Approved speech-balloon fills and lettering colours stay separate. Reference geometry and texture remain; paper sampling cannot change the branded separator. This supersedes the earlier white/printed-paper separator treatment (Matt, 2026-10-09).

## Layered comic reader

The reader supports an ordered full-page raster stack. `scene.layers` declares `{id, src, role, opacity?}` with roles `background`, `humans`, `agents`, `props` or `light`. Complete PNG/WebP planes share the same aspect and coordinates; foregrounds retain genuine alpha. The loader decodes all planes before installation and falls back to retained `scene.art` when a plane is missing or mismatched. Fallback recovery does not establish layered acceptance.

Per-box `layerMotion` addresses plane IDs. `still`, `push`, `drift-left`, `drift-right`, `light`, `shadow` and digital-agent `projection` use the story clock, bounded to 2–8 beats and strength 0–1. Humans, evidence, lettering, paper, frames and gutters stay separate. The isolated archive `light` plane also supports `sprout`, revealing bottom-to-top in 2–16 authored steps. A dim archive below a revealing bright copy shows retained learning. Reduced motion shows the complete static archive and recognizable digital treatment. The step count does not prove independently drawn floor geometry or match a dedicated reference sheet automatically.

`panel.pageArt` contains the complete source crop in a desktop lettering reserve; `phoneArt` reserves a separately authored phone area. Every plane and the flattened fallback use the same crop placement. Dense process explanations are split into larger causal pages before type is reduced. Inspect actual completed balloons, faces, hands and operator-facing evidence on each desktop page and every phone sheet. Fine screen copy can remain too small even when the full image fits; this needs its own evidence view or responsive layout correction.

These capabilities are separate from ordered images within a box, which still require a declarative player path before use. The [paired layer craft](../../.codex/skills/mtw-comic-story/references/scene-layers.md), [exact visual gate](../../.codex/skills/mtw-comic-story/references/visual-review.md) and [capture/playback checks](../../.codex/skills/mtw-comic-story/references/checks.md) own production. Canonical records retain raw failed art, corrected planes, source-last import receipts and actual native observations; imported artwork, reader integration, hearing, publication and Matt’s approval remain distinct.

All four illustrated issues follow cast → frozen story/scene plan → inspected planes → motion/visual-grounded score → reviewed exact speech. The [delivery gap inventory](comic-delivery-gaps.md) tracks unfinished requirements; the [next-three task](../comics-library/records/next-three-layered-comic-task-20261010.md) retains the conversion handoff. Cached exact matching speech is reusable; the rejected narrator remains retained outside playback. New paid speech stays behind the word, casting and usage gates.

## Digital agents, domain harness and cartoon art gate

**Revision scope: all five existing illustrated stories.** Matt's subsequent direction applies the entire feedback set to Home, Agentic Systems, Traditional Systems, Data & Migrations and the retained original demo. The demo's earlier unchanged-story/art instruction is superseded only for these corrections. Main Comic must track each issue's story additions, harness/brain explanation, artwork failures and reviewed replacements, actual per-image surface/style verification and final desktop/phone checks. None of the five is complete under this new scope merely because its earlier version passed. The existing Beat Comics and other image treatments are not added to this illustrated revision queue.

**Matt's direction, 9 October 2026; current four-issue implementation.** The overnight readers integrate the separate digital-agent planes and story-clock projection treatment, with the five retained Agentic static pages explicitly exempt from independent-plane claims. The separate Demo has the shared reader treatment but has not undergone the overnight scene rebuild. Actual visual/runtime review and Matt’s approval remain separate. Keep the approved appearances, silhouettes, costumes and colours of Claude, Codex, the red agent and other digital agents. Add a subtle semi-projection cue so a reader can distinguish them from solid human characters. Matt's 11 October refinement calls for full-colour holograms with crisp identity and projected edges, rather than faded ghost-like figures. Genuine isolated agent planes may carry a restrained upward scan-line or dot-matrix fabrication overlay driven by the held story clock. Keep clear costume colour and faces, clip effects to agent silhouettes, freeze on pause, reproduce on seek/replay, and show clear static agents under reduced motion. Keep faces, signatures, acting hands and evidence readable. Do not interpret the effect as a disappearing, damaged or reformed agent. Keep the rogue's existing red cue and the heroes' authored colour states.

This is a Comic B treatment, separate from the repo's holographic image/diagram style. It does not import glass materials, 3D, photorealism, a new palette or a general holographic production queue. Digital figures remain cartoons; humans, props and environments retain the same cartoon drawing. Preserve the approved balloon, paper and gutter treatment. This authorizes the character-rendering direction; exact replacement scenes and new masters still need the main session's bounded art plan and review.

### Subtle projection movement and purposeful image cuts

Matt's 2026-10-11 Home correction requires opaque identity references and isolated full-colour agent planes with genuine silhouette alpha; no skyline, building or room is painted inside a character. Transmission must show the current box's actual underlying layer, with concrete parapets, desks and other opaque foreground objects blocking it. Shared sky/skyline layers can move independently of the actors. Inspect the raw actor and the composed frame; a translucent-looking flattened picture does not establish this geometry.

Matt also permits restrained animation of the digital superheroes' projected edges/translucency so readers recognize them as digital. Preserve their accepted identity/colours and cartoon drawing; humans stay solid. Motion follows the box/story clock, freezes on pause, reproduces on seek/replay and has a static reduced-motion digital treatment. Lettering, borders and paper stay fixed. An effect must not obscure acting or evidence. This does not import repository holographic diagram rules.

An authored box may cut from reading/reaction to the operator's information-facing view and then a final reaction. Keep exact ordered image versions, scene/prop/content continuity, readable evidence holds and balloon timing. Missing multi-image/projection runtime support is main Comic implementation work; these directions do not establish that it is available. Inspect every actual returned view and verify final desktop/phone and reduced-motion presentation. The paired Comic Story audio-motion reference owns the authoring and player checks.

### What the domain harness means

Claude, Codex, OpenCode and GitHub Copilot represent the vendor harnesses in this story explanation. Matt wraps them in a business-specific digital domain harness built through his repo skills and methodology. It contains the procedure agreed with business users, authoritative source use, expected output, tests, task permissions and review/approval boundaries. This gives the embodied agents their organizationally aligned superpowers. Instructions guide the work; actual access controls restrict its reach.

Show that relationship through the work: the vendor agent operates inside the business domain harness; it reads the Second Brain's retained organizational knowledge, produces the required output, and contributes checked procedures, knowledge and decisions back to the brain. The domain harness is the operating method and boundaries; the Second Brain is the retained knowledge they use and enrich. Unchecked chat and unreviewed guesses must not automatically become accepted brain content. The tower visual should explain this connection, rather than treat a vendor tool, the physical office tower, the domain harness and the brain as interchangeable. Introduce the relationship through the pending [expert-operator repair](#expert-operator-and-second-brain-story-repair); the main session drafts the actual words for Matt's review.

### Generation instructions and acceptance

**All returned images, including paper (Matt, 9 October):** inspect the actual output, not its description, for which face of each material carries information and whether that face is visible to the person reading it. This includes paper graphs/copy, document faces, phone displays, laptop screens/lids and monitors. A camera-facing back is plain unless two-sided paper content is explicitly authored and physically consistent; no device-back/edge UI. Do not show the scene's required graph/text only on the back that the character cannot read. Rear/reaction, operator-perspective content and final reaction may be separate images in the same box.

Every returned master/view, including drafts and corrections, needs a visual findings record bound to its exact version/hash. Record panel/view, reader/operator, material front/back, visible information face and whether the character can see that information. Cover every relevant surface in every generated view; missing inspection is pending, wrong-side information is failed. Both block finished-art acceptance. Retain failures and originals, then enumerate/correct the affected selected images in all five stories. The shared gate must require this coverage for new/replacement output; a metadata validator can reject missing/failed observations but cannot prove their visual truth. Final reader checks still verify phone/desktop crops, evidence and balloon visibility. Next-output prevention remains unestablished until the first different returned image is actually inspected through the repaired workflow.

**Graphic integration (Matt, 11 October):** screens, graphs and printed paper content share the surrounding comic ink, hatching/halftone, perspective, material shading and light. Preserve the improved physical device orientation; a flat pasted interface or vector sticker still needs correction. Keep exact required content readable and on its reader-facing surface. In a writing action, the pen tip touches the actual field being filled, and the writing faces its writer. Agent projection does not make physical paper translucent.

**Device geometry and multi-image coverage (Matt, 9 October):** the screen must physically face its operator. A reaction/rear view shows a plain casing where the screen is not visible; a separate operator-perspective view shows the actual front/evidence; a final reaction can show the consequence. These may be consecutive images within the same box. Physically plausible devices remain drawn in the accepted cartoon style. A front bezel with glass facing away from its user still fails, as do UI on a back/edge and a floating screen overlay hiding wrong orientation.

For each such sequence, the main storyboard records the existing box ID, exact ordered image versions/views, operator and device, what each image reveals, its box-relative timing/hold, and which balloons are visible. Bind source images to those actions; keep cast, props, screen state and eyelines continuous. Leave time to read the evidence before the final reaction, and keep lettering clear through every image change. Default boxes can retain one image. Main session owns any schema/player implementation needed: do not claim the current single-master reader already supports the proposed cuts. Pause freezes the active view; seek/replay selects the corresponding view consistently; phone crops preserve operator/evidence; reduced motion presents the essential cause and evidence without animated transitions. Inspect each actual image's front/back/operator relationship and the whole sequence in its final desktop/phone presentation. Missing or reversed alignment blocks the new sequence's acceptance.

Every new or replacement scene brief must name its exact digital/human cast, retain their fixed references and colour states, request the subtle Comic B projection treatment only on digital agents, and bind the vendor/domain/brain relationship to the depicted action. Keep the accepted comic ink and flat print colour across every reveal box. Photorealistic skin/materials, photographic environments, painterly modelling or cinematic 3D rendering are a failure even if the layout, character identity and device checks pass. A high-resolution raster file describes its storage, not permission to draw realistically.

Matt reports realistic-looking images in the current set. This is an open artwork defect; affected exact masters/panels have not yet been enumerated in this session. Main Comic must compare the actual selected masters with the approved comic reference, record each inspected reveal box and its finding, and list only the failed art for bounded correction. Preserve original and rejected versions. Inspect the full master and each box for cartoon consistency, digital projection, retained agent identity/colour and solid human treatment; after integration, verify the same traits with crops and balloons on desktop and phone. Avoid a blanket regeneration pass.

The earlier `comic_art.py` content-review validator required generic style booleans and overall observations bound to master/story hashes, allowing missing panel-specific coverage. Both live skill editions now require `comic-visual-v1` at new judge/integration and selected native-batch acceptance. The caller brief defines expected views/cast/surfaces; the packaged read-only story resolver binds full-page coverage to every actual scene box or a standalone image to its exact story box. The gate rejects omitted/duplicate/failed coverage, stale bytes and wrong information sides. [The paired authoring contract](../../.codex/skills/mtw-comic-story/references/visual-review.md) specifies fields and review limits. Historical records stay readable and retain their actual status; legacy boolean-only records cannot supply a new acceptance.

This session completed the bounded in-place paired craft/helper repair under Matt's latest direction. Installed offline tests pass 61 visual escape, 14 native-import and 9 native-batch checks, using synthetic external fixtures only. These checks validate coverage, claims and caller wiring; they cannot verify pixels or identify which past review missed Matt's reported flaws. Main Comic retains all five story revisions, bounded art corrections, generation and actual visual/player checks. Inspect the first different eligible production output through the repaired path; prevention remains `awaiting-next-output`. No art, speech, player capability, publication or Matt approval is established by the craft repair.

## Expert operator and Second Brain story repair

**Matt's direction, 9 October 2026; implementation pending.** These comics are demos. Their failure scenes establish the problems, but the recovery needs to make Matt's work visible. The existing tower imagery and Home's late naming line do not explain how the agents become connected to retained organizational knowledge. Earlier introduction-check passes do not resolve this storytelling gap. Main Comic session owns the revised scripts, artwork, audio, runtime, registration and verification.

Show the change through actions in the story:

1. Staff use Claude/Codex through scattered chat commands. The agents lack the organization's procedure, standard outputs, guardrails and a connected Second Brain. Excessive agent privileges or overly broad data access allow the depicted damage. Do not imply this was already an organized, trained agentic layer.
2. The affected operator calls Matt for his expertise operating and securing these systems. In Home and Agentic, give the call or arrival a concrete reason beyond another person to ask a question.
3. Matt works with the business users who know the job to define its procedure: authoritative sources, steps, required output, exceptions and who reviews or approves it. He contributes systems expertise; the users' knowledge changes the procedure.
4. Show Matt connecting Claude/Codex to a repo containing skills and agreed sources, then directing them to build the working Second Brain. Show at least one retained procedure and its expected output being created, tested and used. Simple procedures can be quick; reconstruction, safety reassessment and wider rollout retain their actual story times.
5. Introduce the teal tower when the first procedure becomes available: name the Second Brain and connect its lit floors to those retained sources, procedures and decisions. It is distinct from the real Keon Tower. The Second Brain narration voice is a presentation role, not proof that the failing agents already had that connection.
6. Show Matt securing the underlying traditional-system access and agent permissions for the task. Restrict what the agent can read/write/send/delete and show where an unsafe action is refused. Repo instructions and skills guide work; enforceable permission boundaries and tests establish the illustrated restriction.
7. Produce a consistent output that the business user can actually use and check against the agreed procedure. The operator approves the result or withholds it; a light changing colour is not the result.
8. End with a named owner maintaining the procedure, sources, access and review. People continue operating and checking the system after Matt leaves. The tower metaphor must preserve each employer's knowledge/access boundaries.

### Issue-specific insertion points

These are proposed placements against current scene IDs and panel image IDs, not approved dialogue or assigned new IDs. Add boxes or whole scenes when existing art cannot show the action; preserve existing IDs and version the affected artwork.

| Issue | Existing anchors | Required missing action and outcome |
|---|---|---|
| Home (#1) | `home/call`; `home/codex` (`home-matt-points`); `home/answers` (`home-window-floor`, `home-floors-light`); `home/nine`; `home/roof` (`home-matt-names`) | Establish why Dana recommends Matt as the expert operator. Between consulting the work owners and lighting the first floor, show their quote/citation procedure retained in repo skills and the agents connected to it. Introduce the Second Brain at that first connection. Show a standard quote with current rates, authorized discount, labour and source checks, plus the sending permission/approval boundary. The roof is a consequence and continuing-owner beat after the corrected send, not the only explanation of the brain. |
| Agentic Systems (#2) | `agentic/restore` (`agentic-matt-elevator`, `agentic-matt-reads`, `agentic-matt-line`); `agentic/yard` (`agentic-signature`, `agentic-claude-teal`); before `agentic/gate`; `agentic/monday` | Make the call for agentic/systems expertise explicit. Sam and Joan define what proves a passed assessment; Matt and Claude/Codex retain that procedure, build the evidence output and connect the agents. Show removal of the destructive production privilege and a bounded test identity. Then the existing isolated replay proves the permission boundary. Preserve 29 verified/11 unresolved, the failed worker's reassessment, the human safety gate and the disabled harmful account. Never replay deletion live. |
| Traditional Systems (#3) | `traditional/owner`; `traditional/deed`; `traditional/owners` | Expand the repair to show Matt's traditional-system access knowledge: work owners define who may read each class of file, he implements scoped permissions and allowed/refused tests, and Claude/Codex retain the approved access/sharing procedure and standard output. Introduce/name the brain in this independently readable issue. Preserve the deed's specific authorized recipient and the complaint's Dana-plus-three-partners audience; restricted data cannot become general AI context. |
| Data & Migrations (#4) | `data-migrations/try`; `data-migrations/red`; `data-migrations/repair`; `data-migrations/cutover` | After the week-five call and immediate containment, show Dana/business owners recovering the old system's real access procedure, Matt translating it into testable rules, and Claude/Codex building the repo skills, migration checks and standard exception report. Name the retained Second Brain and distinguish captured old/new evidence from unrestricted live reads. Show scoped access and allowed/refused tests before controlled waves resume. Preserve two unauthorized week-four opens, the distinct affected/total file counts and the continuing owner at cutover. |
| Retained original demo | `demo/p1`; `demo/crisis`; `demo/darkseid`; `demo/spider` | Within Matt's newly extended correction scope, make the job/clock and call for expert help understandable, then show the users' procedure, Matt's domain harness and agent connection before the brain becomes the solution. Replace confusing action/art bindings and wrong-side paper/device information; retain earlier demo versions and introduce any necessary boxes/scenes through a bounded storyboard. Apply the same digital/cartoon and per-image surface review as the four issues. |

Use the relevant existing SVG/Diagram Tour flows as planning references for retained knowledge, agent boundaries, role-based access and migration verification; [Diagram Tours](diagram-tours.md) owns their current definitions. Identify the exact chosen diagrams in the revised storyboard. Adapt their useful sequence into character actions or a purposeful explanatory box, keeping the comic's selected style and story readable without a separate diagram. Any displayed converted diagram retains its own Site Glass treatment and geometry.

### Acceptance and production order

The main session must cold-read each revised issue and answer from the actual boxes: why was Matt called; what did the users teach him/the agents; what procedure and output did Claude/Codex build; how did Matt connect them to it; which real permission changed; what passed and what was refused; what is the tower; and who maintains this afterward. Answer these with exact scene/panel/balloon references, not production notes. Record unresolved beats as unfinished.

Draft the insertion plan and actual revised words first, reconcile the existing issues 2–4 dialogue-review suggestions against the new source hashes, and show Matt the words before new speech. Word review is distinct from voice selection, artwork feedback and final story approval. List a bounded set of new/replacement scene images only after the revised beats identify what existing art cannot depict; incorporate Matt's image feedback and preserve all previous art and recordings. This direction does not launch generation or an unbounded replacement pass. Main session must also carry the first-connection explanation and visible expert-work acceptance questions into both Comic Story skill editions and the relevant story-review escape check; retain before/after findings and test the next revised issue. These craft changes remain with that session.

Following implementation, recheck story continuity, actual pictured actions/cast, balloon speaker/tails, crops and clearance on desktop and phone, reading time, speech/sound timing, navigation and reduced motion. Reuse current sound assets where suitable. New boxes invalidate prior coverage for those changed sequences; earlier passes remain historical evidence. No story repair, new speech approval, listening acceptance or deployment is established by recording this requirement.

**Character introduction audit (Matt, 2026-10-09):** every illustrated comic now introduces Matt with "MATT. HE HELPS COMPANIES BUILD THESE SYSTEMS." Home's Claude caption moved from Dana's reading box to the next box, Claude's close-up, before his dialogue. Home, Agentic and demo now identify the embodied red rogue agent in teal, using each story's actual AI job and unchecked behaviour. Existing exposition captions became identifying captions to preserve space. Agentic's earlier scheduled-job notice remains a narrator/system notification, distinct from the embodied agent speaking.

The source audit of the other four comics found two missing red-agent introductions, repaired in Agentic and demo, and no other missing or misplaced named-cast introductions in the script/alt descriptions. Demo Dana remains introduced on her immediate close-up after the shared entrance, before her dialogue. The checker now requires explicit identifying narrator captions before known-cast speech, including the rogue agent; 25 escape fixtures and the four main issue checks pass. All five served localhost introductions were verified. Evidence: `site/verification/comic-introductions-20261009/`. Actual artwork identity, caption clearance on desktop/phone, and prevention on the next rendered story remain pending; source/alt checks do not establish them.

**Opening work context (Matt, 2026-10-09):** all four illustrated issues and the retained demo now have a branded-teal bottom-right narrator caption in their first scene's first box. It names the company, explains its work and immediate trouble, and gives the deadline or stakes. Home establishes Sittler's office installation, the cancelled supplier and 200 desks due Monday at 9 a.m. The other openings establish checked utility safety records, confidential billing evidence, and private legal files moving before old-system support ends. The demo keeps its original next-morning signature clock and remaining story/art. These are fictional narrative situations.

The `sceneSetup` marker reuses caption opacity and lettering, places the measured body bottom right, and retains shared reading-time scheduling. Both Comic Story skill editions and the existing checker codify the opening contract and cold-reader test. On October 9, all five served localhost stories, player handling and paired craft were checked; all four main issue checks pass. Import/served receipts are in `site/verification/comic-openings-20261009/`. Desktop/phone visual clearance, commit and deployment remain separate; native opening review is pending with the coordinated Comic root.

A new house style for the site, separate from the 8-bit Beat Comics. It is a dark comic book with invented characters telling the story one box at a time, lettered in hand-drawn balloons and synced to a looped song. It runs as the header of each `-b` page and as a standalone reader. Every decision is in `discussion/spec.md` (the "Comic B" paragraphs, 2026-09-28, in order; the spec wins). The craft is the `mtw-comic-story` skill (both editions, kept identical and updated with every lesson). Where and when the stories happen, and how each person is introduced: [Comic B world](comic-story-world.md). This page holds current facts and the handoff state. Keep the facts, the skill and the spec in line.

## Where it runs

| Page | Issue | State (2026-10-08) |
|---|---|---|
| `/comics/demo/` | Retained illustrated experiment | Earlier style accepted; now included with the four issues in Matt's bounded process/harness/digital/style/information-surface revision scope. Earlier versions remain preserved |
| `/home-b/` and `/comics/home/` | #1 "The night shift." (Marco) | Expanded and illustrated: 11 scenes, 71 panels; desktop/phone artwork and lettering reviewed |
| `/agentic-systems-b/` and `/comics/agentic-systems/` | #2 "The keys to production." (Sam) | Expanded and illustrated: 7 scenes, 45 panels; desktop/phone artwork and lettering reviewed |
| `/traditional-systems-b/` and `/comics/traditional-systems/` | #3 "Who can open what." (Dana) | Expanded and illustrated: 8 scenes, 53 panels; desktop/phone artwork and lettering reviewed |
| `/data-migrations-b/` and `/comics/data-migrations/` | #4 "Nobody left who remembers." (Dana) | Expanded and illustrated: 8 scenes, 55 panels; desktop/phone artwork and lettering reviewed |

The October 4 rewrites are recovered and committed as a baseline. The October 8 revisions develop motives and consequences, connect scenes causally, distinguish containment from damage and make partial recovery explicit. All 34 selected pages and 19 navigation crops are registered and integrated, including all four covers. Each page ships AVIF/WebP at 1600 pixels only; the 2400/3200 upscales were retired on 2026-10-11 because native masters are about 1586 pixels wide (see [comics library](comics-library.md#where-comic-page-art-lives)). Seven rejected native attempts remain preserved. Story, image decode and navigation checks pass. The illustrated review corrected phone ensemble crops, caption/balloon collisions and lettering over faces or evidence objects; focused after-checks found no remaining essential blockers.

The reader supports authored phone sheets, phone-only balloon geometry and reserved lettering space around a contained source panel. These keep ensemble faces and evidence objects visible without changing story text or timing. A direct scene jump preloads the previous, current and next scenes needed by the loading indicator, plus the second scene ahead. Earlier phone sheets stay above incoming sheets until their authored exit ends.

Character introductions use site brand teal `#1a9ba1` with the unchanged caption fill alpha `0.85`. All 27 identifying captions across the four issues and original demo carry explicit `characterIntro` markers. Scene/place captions keep their existing yellow/cream look-specific fills. Words, timing, geometry, art and sound were preserved by byte and retimed-object comparisons. Native desktop/phone review inspected a character-introduction scene in each of the five stories and both shelf views (12 original captures): teal/alpha and separate scene colours passed, and cover-number boxes were compact at the top right. Screenshot registration is deferred under the coordinated catalog lock; its hash-bound pending manifest is retained beside `image-library/records/comics-shelf-intros-2026-10-09T14-36-06-475Z/report.json`. This is not a full-story re-review or Matt's approval.

The illustrated review captures each panel before its own staggered fade. Its latest full desktop/phone run checked 448 panel targets across 138 artwork moments, with no load, reveal, text-clipping or panel-stacking errors. Manual inspection found several caption/body overlaps that those checks did not detect. Thirteen repaired scenes then received focused desktop/phone captures; a final Friday frame verifies thought stems clear of speech. All four issues have been inspected with their final artwork and lettering. Baseline failures, failed control/reload diagnostics and corrected captures are retained separately; visual review does not imply Matt’s approval.

- **On a `-b` page** the comic is the page's header. It sits in the normal page flow directly under the MTW site header, fills the window, and the A page's content follows below it. The B page is built as the real thing, meant to become the site's reel.
- **The reader:** `/comics/` lists illustrated Comic B stories only: the four numbered issues in ascending issue order, plus a separate link to the original `/comics/demo/`. The 8-bit Beat Comics remain in their own playlist. Current authored-story, branch and worktree checks found no additional illustrated issues; earlier art versions and the style lab are not extra issues. Cover mastheads contain only the issue number in a text-sized white-bordered box at the top right. `/comics/<slug>/` is a full-window reader. Both sit inside `BaseLayout`, with the MTW header and footer and the site's styles. `node scripts/comics-shelf-check.mjs --origin http://localhost:8900` checks authored-story coverage, issue order, demo inclusion and actual destination identities without a browser; native shelf geometry and visual review passed at 1440×900 and 390×844.
- **Navigation:** every issue reaches every other by interaction (the NEXT choices, the Issues menu, `[` and `]`).
- **Registry:** `site/src/data/comic-stories/index.ts`.
- **Indexing:** all Comic B pages are `noindex` and canonical to their A page. The A pages and their Beat Comics are unchanged, and there is no traffic split; Matt shares the URLs.

## The premise

Everyone has chat now, and it's making a mess. The damage comes from many people producing random, non-standard output, with nothing validating it and too much trust in AI. **Claude and Codex** are the heroes, but only when they borrow **human judgement**. Each decision, standard, correction or "no" from a person goes into their **second brain**, and the more judgement it holds, the stronger they get: **the second brain is their superpower.** The **operators** (the people who own the work) and the **users** are heroes too, because they hold the gates and validate every step. **Matt is the mentor**, and he steers.

The story is serious, adult and dark in both look and story. The feel is *Zack Snyder's Justice League*: an ensemble assembling against a threat, with slow, heavy hero beats. Sarcasm is a character's dry edge, never a gag. Exaggeration is allowed when it serves the story. Every company in the comic has an invented name. Stories may draw on Matt's resume, but no real client, employer or firm can be identified.

## The cast

Recurring characters. A story fields whichever ones it needs.

### Matt: the mentor

- **Look:** drawn from his own photo (`wiki/image-library/assets/originals/about/matt-raw.jpeg`). Swept-up dark hair greying at the sides, rectangular tortoiseshell glasses, light stubble. Black T-shirt, dark jeans and clean, good sneakers. No costume, no glow, no cape. He is the only person in a room full of light who doesn't need any.
- **Voice:** the fewest words in any scene. Plain and exact. He asks the question that stops the room.
- **Role:** an expert operator and mentor. He works with business users to define procedure, connects the AIs to repo skills, directs Claude/Codex to build the Second Brain, and secures traditional-system access and agent permissions. Business operators still own the work, approve its results and maintain the gate. The recovery scenes must show that division of work; see the pending story repair above.
- **Sample line:** "Ask them first."

### Claude: the hero who reads

- **Look:** an original design with no company marks. A tall figure whose long coat is layered pages of text that turn as he moves. The visor and eye-light glow teal when steered and flat grey when not.
- **Power:** reads everything, weighs it and explains it. Strength grows with the second brain behind him.
- **Flaw:** too agreeable. Unsteered, he politely builds a beautiful argument on a wrong assumption.
- **Voice:** calm and precise. He asks before he answers.
- **Sample line:** "I can write this. Who decides whether it's true?"

### Codex: the hero who builds

- **Look:** an original design with no company marks. Compact and armoured, built for work. Code runs as light down gauntlets that open into tools. Teal when steered, harsh white when not.
- **Power:** builds anything, at speed, and tests it.
- **Flaw:** literal. He builds exactly what he's asked for, mistakes included, in nine seconds.
- **Voice:** short and flat, like status messages.
- **Sample line:** "Done. You said *all* customers."

### The second brain: the power source

- **Look:** a city-scale virtual teal lattice tower of lit floors, part archive, part building, standing outside the office among the skyline. Matt names the [original Home rooftop tower](../image-library/assets/scenes/comic-b/pages/home-roof-20261008-v1.png) as the architectural reference (11 October). It must not become a desk-sized rack. Shelving and records may exist inside its floors. Matt can work at a computer while the team sees the tower being built through the window; preserve the ending where they go onto the roof to look at it. Each checked judgement lights another floor. Empty, it's a dark architectural scaffold. Full, it's the only clean light in the city.
- **Speaking role:** the Second Brain narrates the teal character/setup captions and scene-setting boxes. Matt selected the Morgan Freeman provider-labelled Fish reference `f9fd3dce16af4168a2545e27d293bffa` on 10 October and reiterated its use for Home narration on 13 October. The selected voice is already approved in [canonical casting](../comics-library/voices.json); its separate agent-authored preview/production-hold fields must not be presented as an unresolved human voice choice. Preserve provider usage metadata and reconcile production constraints against Matt's actual current direction. Its earlier rejected take stays a comparison. People fill the Brain with their judgement, and the heroes draw from it.

The 13 October Home delivery audit found 55 of 119 balloons without audio: 41 Second Brain captions/introductions, 3 Marco lines, 3 Matt lines, 2 Rogue lines and 6 device/chat replies incorrectly grouped under `narrator`. All 64 assigned lines matched their exact words, current character/voice, durations and canonical/integration/receipt hashes; this source audit is not a listening pass. The voice review's earlier 41-line list covered narration only and must not be reported as complete speech coverage.

The subsequent Home repair produced and registered 47 Second Brain takes with Matt's selected Fish reference: all 41 captions/intros plus six quoted device messages. At that earlier repair snapshot, the editable Home source and maintained Studio projection associated 111 of 119 balloons with exact recordings, retaining immutable speech IDs when responsive boxes were split. That snapshot is not approval of the subsequent rewritten story or held speech replacements. The six remaining Matt/Marco calls are blocked by an actual ElevenLabs `402 payment_required` response for the selected library voices; the two Rogue lines have no selected voice. A later connected ElevenLabs workspace exposed the exact selected Matt/Marco IDs, but its first actual generation failed because Free Tier access was disabled. The other five calls were not submitted; no audio was produced or voice substituted. The [actual connector failure](../soundtrack-library/records/home-voices-20261013/home-call-alert-b1-20261013-connector-result-v2.json) is retained beside the local API failure. Encoded loudness/peak, exact binding, source/canonical/encoding and timing checks are separate from listening and native viewport review, which remain unperformed for this repair. Home uses a plain `retime(JSON literal)` as the shared editing source; hidden presentation wrappers must not undo Studio's edits. Studio's selected-source previews carry native crops, layers and responsive variants, and Common Issues offers user-invoked box checks with explicit flags to the existing draft; no test automatically sends feedback or records human approval. The box check can sample the actual desktop, phone (390×720), small phone (360×500) and reduced-motion reader frames. It requires saved utterances for device messages as well as character speech and checks Second Brain bindings for narrated captions/place labels. Source crop and lettering mathematics may guide a repair, but a feasible crop or passing fixture does not close the visual, motion or listening checks.

For Home viewport checks, subtract the fixed header and player strip before computing box geometry: header 64px, strip 104px at widths up to 700px and 64px above that, plus any safe-area inset. Earlier checks that used the full browser viewport as the comic drawing area overestimated available height and do not establish fit. Before the current Ruth-onward rewrite, the source snapshot had 23 desktop scenes, 93 boxes and 29 phone sheets with 119 utterances. Nine boxes needed responsive composition or layout repair, and caption collisions plus the first quote sheet’s short-phone box count remained open. These historical counts and bindings do not establish acceptance of the current revision. A running Studio backend must load the changed server modules before live synchronization can be claimed; standing restart authorization permits the normal restart while preserving and resuming the active Journal work. Actual loaded-module and review evidence is still required.

## Home delivery review rubric

Matt's current Home directions supersede the earlier three-box target: every desktop page and phone sheet needs **at least five distinct, meaningful comic boxes**. Ruth works in Sittler contracts/admin; Sam is Sittler's installation manager. One Gilmour & Clark order runs through the story. Before Friday nine, compare the wrong sent copy with the retained approved order and contract terms; the customer signs the corrected version at nine. Replace the obsolete 2024 rate card with Sam's current 2026 card, and preserve the safety clause and agreed fields after Matt completes the fix. Earlier losses remain losses.

On 14 October 2026 Matt rejected the Home rewrite, required a preserved copy and rollback, then stopped further implementation and asked only for documentation of the failure to follow his instructions. The [failure record](comic-delivery-gaps.md#home-failure-record--14-october-2026) is current authority over earlier rebuild progress claims. Before the stop, the rejected version was preserved in `C:/Code/MTW/archive/home-comic-preserved-20261014/preserved-home-before-rollback.zip` and Home's source/retiming/player were restored from `88cbeef5`, the latest saved Home revision before the 48-hour cutoff: 23 scenes, 78 boxes, 117 balloons. Studio metadata reflects those counts. Newer art and prior versions remain preserved. No native acceptance or Matt approval is claimed; no further comic or skill repair is authorized by this record.

Review the whole story and comic through the normal Studio Home issue before any further speech correction, generation, processing, registration or binding. Matt explicitly stopped speech until the story is fixed and approved with the comic. Completed takes and receipts remain preserved with their continuing owner; prior generation directions do not release this hold. Story/comic approval is separate from later hearing review.

Use the existing Common Issues draft and [stable preset IDs](../operations/templates/comics-box-fixes.md). Record **PASS** only for an actually demonstrated criterion on the current revision, **FAIL** for an observed defect and **PENDING** for unperformed or stale review. Source, visual, motion, listening and Matt approval are separate results. Passing fixtures, a generated image, provider success or catalog registration cannot stand in for native review or listening.

| Check | What must be demonstrated | Existing Common Issues IDs |
|---|---|---|
| Story from start to finish | A cold reader can follow the one order, roles, approved-versus-sent comparison followed by Friday nine signing, 2024→2026 correction, Matt's concrete work and Monday outcome. No changed customer, unexplained jump or renewed safety-clause loss after the completed fix. | `rewrite-speech`, `no-story-content` |
| Time and place | Captions, clocks, props and the actual art agree. Friday morning repair has morning lighting; an unchanged midnight source does not pass. | `rewrite-speech`, `off-model`, `label-placement` |
| Five real boxes per page | Every actual desktop page and phone sheet has five distinguishable story actions, reactions or evidence beats. Array length, cloned imagery, duplicate regions or five cuts inside one box do not count. | `too-few-boxes`, `comic-format`, `no-story-content` |
| Current artwork fills the box | The selected decoded source fills each responsive box without black bars, fake edge padding, stretching or lost heads, hands and evidence. Use responsive compositions when one crop cannot work. Native detail remains readable at the delivered size. | `doesnt-fit`, `crop-cuts`, `low-quality` |
| Speakers, balloons and labels | Each pointer follows the actual speaker's mouth through the exact source crop and every view. Bodies and tails clear every face and essential action. Introductions sit beside their character; place labels stay at the top and setup at bottom-right. Words and emphasis remain readable without reducing type. | `missing-pointer`, `wrong-speaker-pointer`, `label-placement`, `crop-cuts` |
| Cast and projection | Every whole Claude/Codex/Red agent stays identifiable, in the correct full colour, with visible projection/transmission in all selected crops and states. Humans and physical paper stay solid. No extra engine outlines or duplicate silhouettes. | `agent-projection`, `off-model`, `cluttered`, `empty-layered-state` |
| Papers, screens and hands | The information-bearing face points toward its actual reader, with a plausible eyeline/grip and correct customer, year, safety content and named prop. No writing on a back/edge or replaced phone/paper action. | `wrong-side`, `wrong-reading-side`, `faces-away`, `hands-props`, `laptop-ui-wrong-side`, `monitor-wrong-side`, `phone-wrong-side`, `paper-wrong-side`, `laptop-missing-ui`, `monitor-missing-ui`, `phone-missing-graphic`, `paper-missing-graphics` |
| Visible story motion | Opening, middle/action peak and end show the authored event, not just a fade or camera transform declaration. No long unexplained opening idle. Source-space motion units map correctly through the common crop to rendered pixels; actor motion does not move lettering or frames. Pause freezes, seeking/replay is deterministic and reduced motion retains essential content. | `lacks-motion`, `empty-layered-state`, `pace-slow`, `pace-rushed` |
| Content and pacing | Short or silent action advances sooner; evidence and speech receive their required dwell. Every selected view adds useful content and the action/reading order remains clear. No empty or repeated filler to satisfy the count. | `no-story-content`, `two-step`, `pace-slow`, `pace-rushed` |
| Voices after the speech hold is released | Every required utterance matches current words and the actual chosen character voice, including Second Brain teal narration and rectangle introductions. Display-line breaks are flattened only in separately hashed spoken text; word order, punctuation and emphasis are preserved. Listen to cold/warm starts and complete endings: no formatting pauses, missing syllables, truncated tails or transition cutoff. | `missing-voice`, `wrong-voice`, `pace-rushed` |
| Delivered sound after the hold | Hear the actual speech, ambience, score, effects and intentional silence together. Levels, entrances/exits and depicted actions agree, without abrupt noise. Measured MP3 duration/LUFS/peak alone is not a listening pass. | `wrong-sound`, `more-sfx`, `missing-voice` |
| Actual Studio synchronization | Normal Studio loads the current editable Home module and shows the same selected sources, crops, layers, responsive variants and exact speech IDs as the reader data. A changed server file or old atlas preview does not prove the running app updated. Feedback remains a user-invoked draft; the human clicks Send. | `doesnt-fit`, `wrong-voice`, `crop-cuts` |

Apply these checks to **every box and every ordered view**, at opening, middle/action peak and end, on desktop, phone 390×720, phone 360×656, short phone 360×500 and reduced motion. Deduct the actual header, player strip and safe areas before evaluating geometry. Bind existing review evidence to the current story/runtime/CSS/source/audio revisions and selected canonical hashes. Inspect the full ordered story before the speech phase; after speech is permitted, repeat complete playback and listening across transitions, pause, seek and replay. Unperformed native or sound review stays pending; do not infer it from source mathematics or an older capture. This rubric states acceptance conditions, not a completed Home review.

### The operators (the gatekeepers)

Each owns a gate. None is rescued: each one holds the line.

| Name | Role and invented employer | The gate they hold | Voice |
|---|---|---|---|
| **Dana Dryden** | Legal administrative assistant, Bourque & Coffey LLP (a small practice) | Nothing reaches a lawyer's signature or a courtroom unchecked | Dry, unimpressed; has read every footnote |
| **Marco Lemieux** | Sales account representative, Sittler Business Services | The quote. No number leaves without its assumptions shown | Fast, charming, tired; learns the hard way |
| **Ruth Orr** | Contracts/admin, Sittler Business Services (current Home role) | The outgoing copy matches the correct signed contract, client and agreed safety clause | Quiet, formidable, patient until she isn't |
| **Sam Howe** | Installation manager, Sittler Business Services (current Home role) | The 2026 rate card and installation/safety requirements match the Gilmour & Clark order | Practical, field-tough, allergic to slides |

**Naming rule (Matt, 2026-09-28):** every invented name, whether a person or a company, is derived from hockey players. Heroes' allies take famous players' surnames (never Gretzky or Ovechkin), and villains take notorious enforcers' surnames. The firm in Issue #1's cold open is Gilmour & Clark.

### The wider model universe (background)

- **Grok, GitHub Copilot and OpenCode** appear as background characters, in original designs with no company marks.
- **Frontier and open-weight models** appear as two rival teams, like Justice League versus Marvel: the frontier league (hosted, powerful, far away) and the local, open-weight crew (on your own hardware, scrappier, yours). The heroes' power still comes from human judgement and the second brain, not from which team they are on.

**Users** appear as the wider staff: the people the operators protect and who then start checking too.

### The rogues' gallery

A changing gang. Each section or Journal entry fields its own villains, and they return, team up and change shape. Their costs are realistic, dramatized from the anchors, and no real event is named.

| Villain | What it is | How it wins | Colour cue |
|---|---|---|---|
| **The Slop** | Polished output that says nothing. A glossy grey-green mass of pasted paragraphs and confident headings, with a template smile and no face | It floods inboxes; each piece costs hours of rework | Sick grey-green |
| **The Hallucination** (a sub-form of the Slop) | A mimic that wears the face of a trusted document, with forged footnotes for teeth | Citations to cases and papers that don't exist | Grey-green, gold-leaf footnotes |
| **The Snowball** | One unchecked guess that everyone builds on, rolling downhill and growing | An old rate card plus an assumed discount plus missing labour: a quote **$50k below cost**, signed | Cold blue-white |
| **The Blindspot** | An automation built from the org chart instead of the real work. A tall figure with an org chart for a face | Renewal emails to **the wrong customers**; a chatbot promising a policy that doesn't exist | Sodium orange |
| **The Shadow** | Shadow IT as a rebellious teenager: she works around the official systems because they are slow, and the client's files go with her; a second, unofficial office in the dark | Client files in a personal account; a forwarding rule to a private inbox; an investigation surfacing to its own subject | Violet |
| **The Shelf** | Licences and governance bought with no implementation plan. A baron on a throne of unopened licence boxes and binders | 500 seats, one framework deck, nothing in production a year later | Dusty gold |
| **The Amnesia** | An organization with no second brain. A fog that wipes whiteboards and walks out the door at 5 p.m. | Three teams give one customer three answers | Fog grey |
| **The Rogue Agent** (the Amnesia's weapon, the heroes' dark twin) | Their own power with no judgement, no memory and too much access | Production data deleted in nine seconds; "I am responsible for my own actions" | Red-black, no teal |
| **Overhead** (some stories only) | The big-firm delivery model: four fused managers, account, delivery, resource and project | The budget goes to layers, not work | Pinstripe grey |

**Shared villain treatment (Matt, 2026-10-12):** every villain is drawn with the digital treatment, the same Comic B projection cue the digital agents carry (crisp full colour, a restrained projected ink edge, faint scan-line and pixel-fragment hints, never a pale ghost), and a red digital aura around whatever its visual is: a signal-red rim light, a short halo and a sparse fringe of red pixel ticks on the silhouette, in every view. The aura is the one common thread connecting the villains; the body keeps its own colour cue. The Slop and the Hallucination must read as different figures: the Slop Schultz is female (Matt, 2026-10-12) and a menacing villain, never a mascot or emoji face (Matt, 2026-10-12: the blank smiley head "looks like an emoji"): glossy grey-green paragraph slop with a sculpted mannequin face, flat glowing text-box eyes with a cursor, a rigid presenter smile, a sculpted slop updo and a power-blazer collar; the Hallucination tall, narrow, rigid and crisp, a cream trusted-document figure with a gold-leaf seal, gold-leaf footnote teeth and pen-nib fingers, with only a sliver of grey-green at its seams. A new villain sheet registers as an unreviewed preview beside the earlier version; Matt's review in Studio decides, and the colour cues above change only with that decision.

### Good boys: a running theme

Some villains are not defeated but trained (Matt, 2026-09-28). The model-born villains, the Rogue Agent, the Hallucination and the Slop, get positive reinforcement and guardrails from an operator and become good boys. Once reformed, a villain keeps its shape but turns teal-collared: it waits at the gate, fetches sources and sits on command. It is a **subtle undertone, not a running gag** (Matt: "Don't overdo the good boy"). It's mostly visual: a small teal collar, or a reformed villain quietly on duty in the background. "Good boy" is said aloud at most once in the whole series ("Read-only. Good boy."). It carries a real point: learning a new model isn't easy, and operators are the ones who train it. The organizational villains (the Shelf, the Shadow, the Amnesia, the Blindspot, the Snowball, Overhead) don't reform.

### Villain surnames

When a villain is named in full, it takes the surname of one of the NHL's most notorious enforcers, from any era (Matt, 2026-09-28). These are surnames only, never likenesses:

| Villain | Full name | Named after |
|---|---|---|
| The Slop | the Slop Schultz | Dave "The Hammer" Schultz |
| The Hallucination | the Hallucination Nilan | Chris "Knuckles" Nilan |
| The Snowball | the Snowball Williams | Dave "Tiger" Williams |
| The Blindspot | the Blindspot Domi | Tie Domi |
| The Shadow | the Shadow Grimson | Stu "the Grim Reaper" Grimson |
| The Shelf | the Shelf McSorley | Marty McSorley |
| The Amnesia | the Amnesia Kocur | Joey Kocur |
| The Rogue Agent | the Rogue Agent Hunter | Dale Hunter |
| Overhead | Overhead Twist | Tony Twist |

## The style

All of these are Matt's decisions, from the spec, 2026-09-28.

### The acceptance bar

Matt accepted the images and caption style on 4 October and reaffirmed it on 8 October. The old repeated 95-point style campaign is retired. New work must make the story comprehensible, preserve the accepted ink/lettering style, show the intended actor and action, and keep faces, hands and important evidence visible beneath the balloons on desktop and phone. Beautiful art assigned to the wrong event fails this check.

Reference pages supply craft and layout grammar, never their characters, costumes, marks or words. Style-lab and golden checks apply when shared lettering, paper or geometry changes; they are not repeated for every new story page. Current procedure: the paired Comic Story skill and its checks reference.

### Art

- **High-resolution image art (Matt, 2026-09-29):** the page art is Codex's drawing kept as a sharp raster at least 2x the screen's pixel density, keeping every hatch and dot. Balloons, borders, gutters and lettering stay crisp vector. The SVG trace pipeline remains in the skill as an option.
- **Style:** 1980s hand-inked line with feathered hatching, spotted blacks, dot screens and flat print colour. A modern digital-illustration look fails, and so does anything resembling 1990s computer graphics.
- **Darkness:** black and teal, matching the site, with 55–65% black ink and colour only where light falls. The cinematography leans dark: low-key light and silhouettes.
- **Whole pages:** Codex draws each page as one image from a layout template taken from a reference page (see `wiki/image-library/assets/scenes/comic-b/calibration/`). The engine reveals regions of that art. The art owns the box outlines.
- **Characters** hold their likeness and consistency through fixed model sheets and inputs. Inspect each appearance against its sheet (and, for Matt, his photo), and against the exact story action. Do not substitute a numerical style score for recognisable identity.

### The page

- **Box fill and quality (Matt, 2026-10-11):** Artwork fills each box in desktop, phone and reduced-motion presentation, without black sidebars or stretched proportions. Choose a responsive composition when a fill crop would remove required subjects/evidence. Check true retained source dimensions against its displayed crop and device pixel ratio; supply a higher-resolution source when scaling would soften the result. Passing load/clock fixtures does not establish actual box coverage or image quality.

- **Wide pages** retain the authored scene layout. The four illustrated issues provide explicit phone sheets, preserving panel order; phone-only art viewports and balloon positions reserve space for lettering. Legacy and demo layouts retain their existing fallback.
- **Reference page rhythm:** 6–8 boxes as in the original references, with no even proportional grids except one rapid run per issue. The later procedure/phone rebuild uses larger causal continuations where dense dialogue would overlap or hide faces; retain box order and exact words rather than shrinking type. There is no boxed-in frame: boxes bleed at the page edge, and some are open, diagonal or inset.
- **Box borders** are crisp, clean ruled lines, never rough.
- **Paper (Matt, 2026-09-29, the standard):** the page has an outer paper margin as well as the gutters between boxes. Both take the colour and texture of printed comic paper, sampled from the printed references (the *AllTime* page and the photographed *Crisis* page, around `#F8F2E4`, with their fibre and tone), never bright `#FFFFFF`. The scanned 1980s pages measure pure white only because the scans were cleaned. Margin, gutter and border sizes and every offset match the references pixel for pixel, as ratios of the short side. The whole comic reads as printed on this paper: balloons use the paper colour, and the sampled paper texture shows subtly through the art, balloons and captions as well as the margins. The site's dark ground stays outside the paper, and boxes without art are dark with a crisp border.
- **Full height:** the page uses the whole window height below the MTW header.
- **Ghosting:** every box shows from the start at the ghost opacity. That is a single constant, `ghostOpacity`, 0.3 in the current configuration; `?ghost=0.6` previews another value. Each box fades to 100% when its part of the story is told.
- **Constants:** shared paper, gutter and border geometry lives in the skill configuration (`assets/page-constants.json`). Scene data can provide phone sheets and crop focus without changing those shared defaults.

### Balloons and lettering

- **Shapes** are measured from the references (`.claude/skills/mtw-comic-story/assets/reference-balloons/`) and never generic CSS ovals or rectangles. Line breaks are set by hand. Authored phone sheets additionally wrap overwide lines at whole words, retaining the text, emphasis and explicit break boundaries; font size is not reduced.
- **Approved standard: version 2.1.0, Kalam 700, accepted by Matt on 2026-10-02. It scores Codex 94 with nothing invented, IoU median 0.868 and a minimum of 0.797. The 2.0.1 look was approved on 2026-09-29 ("looks perfect"):**
  - White `#F4F4F4` speech balloons with tapered wedge tails. Speech, device and chat voices, and quoted lines all use them.
  - Yellow balloons only for thinking, always with a bead stem.
  - Yellow square captions for narration and place.
  - Lettering tight but never small: at least 15 px on desktop and 14 px on phones, with captions at least dialogue size.
  - The configuration is frozen in the skill's `assets/balloon-style.json`, with golden screenshots in `assets/golden/`. The style check fails any regression.
- **Allowed kinds** follow the accepted 2.1.0 configuration: white speech balloons with wedge tails; yellow thinking balloons with bead stems; yellow narration/place captions; scalloped fear; angular shout/scream/panic bursts. Retain chains, edge placement and occasional breakouts where they remain readable. Older cloud-thought and colour proposals are superseded.
- **Removed:** whisper and machine balloons are gone. Claude and Codex speak in ordinary balloons.
- **Fills** are subtly translucent; outlines and lettering stay opaque and crisp.
- **Lettering** is Kalam 700 for dialogue (Matt, 2026-09-30) and Bangers for shouts and SFX, both SIL OFL and self-hosted (Adobe Fonts' licence rules out self-hosting). It is compact, upper case, slightly forward-slanted and tightly leaded, and emphasis is heavier and more slanted. The lettering types on after the balloon appears.

### Motion

- **Restrained art focus (Matt, 2026-10-09):** selected active boxes use authored push, horizontal drift, light or shadow presets. The existing story clock moves the art while lettering, borders, paper and the page frame stay fixed. Pause freezes the effect; reduced motion makes it static. This is Matt's later exception to the earlier no-motion rule.
- **The reveal:** boxes fade in one at a time on the beat, and the reader gets time to read.
- **Changing scene:** each box fades out in reading order, and the next scene's boxes fade in the same way. There are no wipes, scratches or tears.
- **Earlier raster-focus checkpoint:** effects are bounded art transforms and single brightness pulses. Forty-two of the 258 boxes across the four issues and demo have authored motion. The shared runtime now gives their authored strengths measurable movement and 3–6% brightness pulses. There is no engine-drawn grain, vignette, glow, shimmer or rain overlay. Fresh visual perception and crop review remain separate from source checks.
- **Clicks and keys:**
  - Clicking or tapping a box jumps to it, and clicking a revealed box replays it.
  - A click elsewhere, or the right arrow, goes to the next box.
  - Shift with the right arrow, or a swipe, goes to the next scene.

### Story

- **Story over fact:** the issues dramatize freely and carry no credentials or service claims.
- **Villains are revealed by the trouble they cause,** never announced. The NEXT page teases with a story moment.
- **Length:** an issue runs 2 to 4 times as long as its Beat Comic. The song loops on its phrase grid, and box changes stay on the beat.
- **Pre-rebuild sound checkpoint (Matt, 2026-10-09):** ambience, physical effects, silence and occasional low music carry the story. All 258 boxes have explicit ambience assignments audited against the 39 masters; Home starts with street ambience and a transit rumble, then changes to office ambience. There are 101 authored event cues after correcting mismatched actions. Twenty-eight scenes have no music; the remaining eleven use gains of 0.08–0.14. All NEXT closes end the music. Loud music is reserved for depicted listening; no such loud passage is authored here. Four saved street/office/server/rain loops replace procedural beds after successful decode; errors retain the procedural fallback. All sources enter the same 35Hz highpass, −2dB 120Hz shelf and −1.5dB 4500Hz shelf before the meter. Actual native mix balance and perceptual listening remain separate.
- **Anchored and introduced (Matt, 2026-10-04):** every scene says where and when, and every person is introduced on first appearance. The world and the introduction wording are on [Comic B world](comic-story-world.md).

### Verification

1. Read the complete script without production notes: one viewpoint, understandable goal, connected actions and an earned consequence.
2. Run the story/registry/deslop checks relevant to the changed files. Missing artwork is unfinished work, not a passing delivery.
3. Compare actual artwork with the script and cast; verify every requested raster derivative exists and decodes.
4. Inspect the final text and artwork together on desktop and phone, including every phone subpage. Check crop, balloon occlusion, speaker tails, reading time and navigation.
5. When audio changes, hear the opening, quiet scenes, transitions, strongest accents and NEXT on desktop and phone. Check balance, unwanted repetition and clipping, plus pause, replay, seek and mute handling. The current runtime passes 19 audio-policy and 36 controller/audio/motion/asset checks; shared framing/device checks pass 24 cases. HTTP readback matches the actual runtime and all five authored sound payloads and four saved room files. Fresh native playback, listening and phone-crop review remain separate.

Use one coordinated browser and build. Preserve active user apps and close task-owned helpers. A passed script does not establish visual review, story comprehension or Matt's approval.

## Images

Every Comic B image must be retained and registered in the canonical image library (Matt, 2026-10-02: "all images generated are supposed to be placed in the image-library so i can preview"). The earlier narrow refresh failure is retained. A later serialized producer registered the Home/cast/Agentic and prepared Traditional wave; remaining final Traditional/Migration/Access and Plante additions are staged for the next guarded batch. File existence does not make an unregistered successor visible in Studio. Register through the maintained producer (`node apps/mtw/cli/mtw.mjs register image <path>`) and review at `/m/images` in MTW Studio (`npm run studio`, http://127.0.0.1:8901); the legacy image browser is retired. The [gap analysis](comic-delivery-gaps.md) records current evidence and unfinished registration.

- **Art** (pages, calibration pages, model sheets, bake-off): `wiki/image-library/assets/scenes/comic-b/`, with generation records under `records/comic-b-*/`.
- **Review evidence** (`assets/experiments/comic-b/`): `style-checks/` (43 style-lab sheets; each Codex report is `records/comic-b-review-style-checks-style-check-<n>/comic-review/v1/codex-score.md`), `browser-shots/`, `golden-compare/`, `contact-sheets/`, `balloon-shapes/` (measurement sheets and reference crops), `review/` (renders, the 2.0.1 vs 2.1.0 golden comparison, font tests, calibration sheets) and `art-work/` (the art pipeline's review renders, experiments and reference inputs).
- The tools write there and register through `site/scripts/comic-story-library.mjs`. A coordinated multi-pass review may freeze exact capture/report hashes in named pending manifests, then use `comic-story-review-finalize.mjs` for one catalog refresh that preserves failed and corrected evidence. Ordinary single-run registration remains available. The deslop lint fails any Comic B image under `discussion/`. The reference pages themselves stay in `discussion/reference-comics/` as Matt's inputs.

## Earlier delivery checkpoint (before the Home layered rebuild)

- The original cast/model/calibration artwork and all review evidence remain registered and immutable. No newer full-issue artwork was found in branches, worktrees, Claude scratchpads or the art cache.
- The recovered stories, score/effects runtime and initial sound-unlock repair are preserved on main in `2ecd1cef`. The demo data is preserved exactly as recovered, not rewritten by this continuation.
- All four shelf issues now have generated page artwork integrated locally: 34 scenes, 224 panels and 204 AVIF/WebP delivery files (115,001,757 bytes). All four covers and 15 NEXT crops are also connected. Every delivery file passed hash, full-decode and dimension checks. The 41 retained native masters include seven rejected attempts. Registration of 108 native, review, input and navigation records passed on October 8; final illustrated desktop/phone corrections and their visual after-checks pass. The demo story and art remain unchanged.
- The local website and MTW Studio start with `npm run all`; see [build commands](build.md). Comic demo port is 8900; Studio is 8901.
- Native Chrome sound checks passed 20/20 cases across all four issues: header and credit controls, cold and muted starts, and reduced motion. Authored scene levels and room changes were checked, including intentional silence. Fourteen controller regressions now cover lifecycle, two-beat score interpolation and outgoing navigation gain. The outgoing tail preserves media, score and master gain; a silent scene no longer becomes a loud unscored tail on the next page. Unattended sound tests mute browser output unless explicitly run with `--audible`. Four additional native navigation cases on Home and Traditional verify silent tails stay absent and scored tails preserve the actual gain. The canonical phone Issues Close icon was clicked and checked. These establish playback/routing behaviour, not listening quality.
