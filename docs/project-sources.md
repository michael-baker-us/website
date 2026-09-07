# Project selection

The homepage features four projects with implemented behavior, distinct engineering
choices, and screenshots in their source repositories. Copy is based on local READMEs
and spot checks of the implementation, not the older personal project roadmap.

| Project | Why feature it | Local evidence | Screenshot source |
| --- | --- | --- | --- |
| Track Days (`~/repos/racing`) | Playable 3D racer with a track editor; shared construction path for shipped and custom circuits | `README.md`, `scripts/track/track_builder.gd`, `scripts/track/track_shape.gd` | `docs/screenshots/editor.webp` |
| VibeCheck | Connects QA experience to AI-assisted development; verification freshness has a concrete implementation | `README.md`, `src/verification/verification-service.ts` | `docs/images/vibecheck-status.png` |
| Quiver | Useful API tooling with shared execution across UI and CLI; paired with Bullseye for mock APIs | `README.md`, `packages/core/src/runner.ts`; Bullseye `README.md` | `docs/screenshots/ui-request.png` |
| Motherload | Shows simulation, rendering, procedural content, and persistence without a game engine | `README.md`, `src/game/save.ts`, simulation and test modules in `src/game/` | `docs/screenshots/surface.webp` |

Screenshot files are copied unchanged. The homepage presents them as captioned figures
in a shared paper frame, with restrained saturation applied only in CSS. Every figure
links to the unfiltered, full-resolution original. The tall VibeCheck panel is labeled
as a detail and shows its upper portion. Its example verification counts
are screenshot fixture data, not portfolio-wide test or coverage claims.

CI Pipeline Visualizer, Software City, and Git Galaxy appear in a smaller list:
these add CI domain knowledge, architecture analysis, and graphics exploration.
Software City retains its documented pre-alpha qualification.

Track Days is the repository's actual product name; `racing` is its local directory.
The earlier `outrun` repository is a separate project. Track Days demonstrates a broader
implemented game/editor system, so it gets the featured slot.

Status has substantial work but no origin remote configured locally. Consensus
(`decider`) identifies itself as milestone M0. Neither is prioritized over the four
featured projects. git-branch-cleaner was restored to the smaller project list during the original-content audit. The remaining games and small utilities are omitted to keep the
homepage selective. No unreleased roadmap features or private work are presented as
public demos.

Track Days uses Kenney art; Motherload is an independent tribute to XGen Studios'
game. Their repository READMEs contain the full credits and licensing details.
