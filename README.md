# DogYears
<img width="2172" height="724" alt="Misty Marshland_ Dog Years" src="https://github.com/user-attachments/assets/aa0ef4d9-cf80-478f-9a40-af7bd3de82e7" />

A playable first-person narrative game about the afternoons after a loss.

<table>
<tr>
<td><img src="screenshots/01-title.jpg" alt="Title screen in the hallway"></td>
<td><img src="screenshots/02-kitchen.jpg" alt="The kitchen in afternoon light"></td>
</tr>
</table>

![A memory line drawn into the room](screenshots/03-memory-text.jpg)

<table>
<tr>
<td><img src="screenshots/05-miniature.jpg" alt="The unfinished miniature on the work table"></td>
<td><img src="screenshots/04-bedroom.jpg" alt="The bedroom"></td>
</tr>
<tr>
<td><img src="screenshots/07-phone.jpg" alt="The phone thread with Mara"></td>
<td><img src="screenshots/06-garden.jpg" alt="The back garden and the path out"></td>
</tr>
</table>

![An ending](screenshots/08-ending.jpg)

## A place to remember

From the title screen, choose **A place to remember**. Pick the cup, collar or gate and write a short note. Each object has one local save slot, separate from story progress. Saving replaces its previous note in this browser profile. Download a 1440 × 900 PNG of the preview to keep a copy. This does not publish anything. Erasing a note does not delete downloaded images.

## Watching it

<table>
<tr>
<td><img src="screenshots/09-interlude-trail.gif" alt="The hunter walking the wet trail in the first forest film"></td>
<td><img src="screenshots/10-interlude-deer.gif" alt="The hunter and a grazing deer past the gate in the seventh film"></td>
</tr>
</table>

Two of the seven interludes, captured from the game. The complete recordings are attached to
[release v0.4.0](https://github.com/NoahIsARider/DogYears/releases/tag/v0.4.0):
a [twenty-scene playthrough](https://github.com/NoahIsARider/DogYears/releases/download/v0.4.0/DogYears-playthrough-720p.mp4)
that runs 21 minutes and includes every film, and the
[seven films on their own](https://github.com/NoahIsARider/DogYears/releases/download/v0.4.0/all-seven-interludes-720p.mp4)
with their sound. GitHub does not play MP4 files inside a README, so the films are linked rather than embedded.

Open **http://localhost:5174/** while the local server is running. To start the built version later, run `pnpm build` once and then double-click **Start DogYears.cmd** (requires Node.js). All player-facing text is English. There is no model-viewer sidebar or room-selection interface in the game.

The transparent full-body deer desktop icon is bundled at `dist/icons/DogYears.ico`. To apply it to a Windows shortcut, open the shortcut's Properties, choose Change Icon and select that ICO file.

## Desktop build

`desktop-app/` wraps the same build in an Electron window. The game needs to be served over HTTP —
ES modules, `fetch` for the glTF asset and the sprite sheets, pointer lock for the first-person
controls — so `main.cjs` starts a loopback server for its own `dist/` folder and points the window
at `127.0.0.1`. Nothing is exposed beyond the machine.

```
pnpm build
cp -r dist desktop-app/dist            # then keep only models/DogYears_ArtPass_Hero.glb
cd desktop-app && npm install
electron .                              # run it
npm run package                         # release/desktop/DogYears-win32-x64
```

`node tools/verify/verify_desktop.mjs` launches the packaged exe over the DevTools protocol and checks that the
window opens, the glTF and the forest sprite manifest are served, walking mode is reachable, the
pause menu writes a save and a reload restores it. The packaged Windows folder is attached to the
GitHub releases; the Electron runtime makes it about 400 MB unpacked, which is why it is not in the
repository. The current build is [release v0.5.0](https://github.com/NoahIsARider/DogYears/releases/tag/v0.5.0),
which also carries the runtime glTF and the recorded playthrough.

## Playing

- **W A S D** — walk; **mouse** — look. **Shift** slows your steps.
- **E** — touch an object. While holding it, drag to turn it; **E** enters the memory, **R** puts it down.
- In memories, approach the indicated part of the room and **hold E** for a physical gesture. Release E between gestures. **R** leaves early.
- Decide whether to leave an object, make room, or take it with you. The room changes with the decision.
- The bed starts a wordless pixel forest interlude, then advances to the next morning. The front door and quiet chair let you wait.
- During forest films, Esc pauses and holding Space skips. Playback resumes after a reload. The films follow your sound settings.
- **P** — read the old phone. Ellis's archive and Mara's living conversation have separate threads.
- **Esc** — pause, change settings, or begin again. Saves are local to this browser.

Mouse sensitivity, field of view, mouse smoothing, sound and reduced graphics are adjustable. Head movement is off by default. The game caches slowly moving sun shadows and can reduce ambient occlusion when sustained frame time is high.

## This build

Seven authored chapters contain twenty staged memories, eight keepsakes, twenty-four optional household observations, evolving messages, three object decisions and five endings. The same room and gesture acquire different meanings as the week progresses. The day-five attempt to finish a miniature leads to a concrete request for help and the last-day act of holding a door for a living friend. The playable screenplay is in `src/story.js`; narrative direction and revisions are in `docs/STORY.md`.

Narrative lines occupy three-dimensional space near their objects, with parallax, depth occlusion and short reading intervals. There is no mission panel, checklist, room-selection interface or screen progress bar. The phone, pause screen and object decisions retain minimal functional interfaces.

## Forest interludes

Seven wordless pixel films follow the hunter through the same cold woodland, an empty shelter, failed attempts to hold a loose board, a small repair and a gate. Small birds and rabbits inhabit the background; the final film ends with the hunter and a deer looking at each other, held as a still image for six seconds. They total 8 minutes 54 seconds and play inside the chapter transitions without titles, instructions or menus. A separate review reel is available at `/interludes.html?chapter=2&reel=1`; the approved first scene also retains its walking preview at `/forest.html`. Details, original asset provenance and test scope are in `docs/FOREST_PREVIEW.md`.

## Typography

Two bundled faces carry the writing. Cormorant Garamond sets the book text, the menus and the phone. Mansalva, a dense crowded hand, writes the memory lines, the day card, the decision lines and the small prompts. A memory line is drawn into a 2048×640 canvas and placed as a billboard near its object, so the type is real geometry with parallax and depth occlusion instead of a screen overlay.

Both families are under the SIL Open Font License and ship with their licences in `public/fonts`. The face was chosen by rendering the same line in each candidate and photographing it inside the actual room before adoption; `tools/fetch_font_options.mjs`, `tools/fetch_elegant_options.mjs`, `tools/fetch_cramped_fonts.mjs` and `tools/scene_font_compare.mjs` reproduce that comparison. Changing the handwriting face means editing one `@font-face` block in `src/type.css` and the canvas font string in `src/spatial-text.js`.

The art revision combines artist-authored furniture and scanned PBR surfaces with original story props and fitted garments. Worn joinery, fabric weave, ceramic surfaces and peeling paint use distinct material treatment. Curtains and blinds interrupt the moving sun; a photographed HDR environment supplies indirect illumination.

This is a playable production iteration. It does not yet represent a four-to-five-hour commercial release. Memories occur in the house; remembered dialogue uses short spatial captions, without recorded actors or cinematic character performances.

The house has connected rooms and a walkable back garden. The scenery includes a yard, stones, fence, vegetation, distant tree lines and multiple three-dimensional terrain ridges. The previous house inspection source and exports have been retained separately.

## Files

- `index.html`, `src/` — the game. `src/main.js` runs the flow and the quiet interface, `src/story.js` holds the screenplay, `src/game.js` the narrative state and the ending rules, `src/world.js`, `src/memories.js`, `src/controls.js`, `src/audio.js` and `src/spatial-text.js` render the house, the tactile memory actions, navigation, local sound and the spatial type.
- `public/fonts/` — Cormorant Garamond, Mansalva and their OFL licences.
- `public/models/DogYears_ArtPass_Hero.glb` — the runtime art asset, with the furniture, the detailed architectural miniature and the exterior scenery. Compressed maps keep 2k surfaces on hero objects and 1k on small props. `node tools/build/validate_art.mjs` checks the exported image bindings; `node tools/build/repair_glb_textures.mjs` restores artist roughness maps affected by Blender's WebP channel-packing exporter.
- `public/environment/`, `public/art/` — the photographed HDR environment and the watercolour hung in the house.
- `screenshots/` — the running-game captures used above.
- `THIRD_PARTY_ART.md` — model, material and environment credits and licences.
- `src/forest/` — the interlude player, renderer, audio, timeline and the seven episodes; `public/forest/saga/` holds the sprite atlases and palettes it draws with.
- `forest.html`, `interludes.html` — the standalone walking preview and the review reel for the films.
- `tests/` — narrative state, save migration, discovery and forest timeline unit tests.
- `docs/` — story direction and the notes for each revision.
- `desktop-app/` — the Electron shell (`main.cjs` plus its own `package.json`); `dist/` and `node_modules/` inside it are build output.
- `tools/verify/` — the browser and unit checks: the story playthrough, the art and font checks,
  the interlude flow, the packaged build and the desktop shell.
- `tools/build/` — packaging, recording and asset scripts (`package_game.mjs`, `record_*.mjs`,
  the texture downloads and `validate_art.mjs`).
- `tools/art/` — the Blender scripts that generate and polish the house, garden and exports.
- `tools/` itself — the one-off harnesses for type comparison, forest sprite building and README shots.
- `serve.mjs`, `Start DogYears.cmd`, `Start Viewer.cmd`, `Start DogYears.vbs` — the local static server and the two Windows launchers.

The Blender sources (`DogYears_ArtPass.blend` and the earlier house and game scenes), the downloaded third-party scans and the superseded GLB exports are not tracked here. They are large binary working files that live beside the repository on the build machine. Everything needed to run the game and to rebuild its JavaScript is in this repository.

## Development

`pnpm install`, `pnpm dev`, `pnpm build`, `pnpm test`.

`node tools/verify/verify_story.mjs` plays all twenty scenes in order using ordinary keyboard movement, real action durations and chapter transitions. It also checks disposed-object anchors, save/reload, asking Mara for help and the final arrival. `node tools/verify/verify_art.mjs` checks the running art asset, room views, spatial text bounds, fonts and environment lighting. `node tools/verify/verify_game.mjs --metrics` records frame-time samples. The older default game script predates chapter gating; use the story script for current progression coverage. Browser scripts use this machine's bundled Playwright runtime and installed Chrome; adjust their paths on another machine.

For a separate built-game server, run `node serve.mjs --port 5175`; browser checks accept `--url http://127.0.0.1:5175`. `node tools/verify/verify_story.mjs --hero-only` replays the fifth- and sixth-day miniature scenes, including packing, unpacking and the animated door. `node tools/build/package_game.mjs` packages the current build under `release/DogYears`, keeping obsolete model exports out of that folder. `dist/` is not tracked, so run `pnpm build` once before using `Start DogYears.cmd`.

`RECORD_DIR=deliverables/playthrough node tools/verify/verify_story.mjs --url http://127.0.0.1:5175` runs the same twenty-scene playthrough and also writes a video of it, including every forest interlude at its real duration. The recording is WebM from the bundled Playwright browser and needs `npx playwright install ffmpeg` once.

`node tools/build/record_interludes.mjs` re-records the films on their own at four times the native canvas size; `node tools/build/record_forest.mjs` and `node tools/build/record_wildlife_saga.mjs` cover the earlier preview and the wildlife sheets.

Blender renders are material reviews. Delivery screenshots come from the running game because its real-time lighting differs.

## Visual references

- [Giant Sparrow / PlayStation: the personal stories and details behind What Remains of Edith Finch](https://blog.playstation.com/archive/2017/04/25/the-personal-stories-that-shaped-remarkable-ps4-adventure-what-remains-of-edith-finch-out-today/) — environmental storytelling, physical action and lived-in detail.
- [Nordiska Kök: The Rustic Cottage Kitchen](https://www.nordiskakok.com/kitchen-blog/classic-green-farmhouse-kitchen) — cabinet construction, ceramics and domestic materials.
- [Rees Architects: Ecliptic Cottage](https://www.rees.archi/residential-projects/ecliptic-cottage) — daylight, plaster and sequences of space.
- [National Gallery: Hammershøi, Interior](https://www.nationalgallery.org.uk/paintings/vilhelm-hammershoi-interior) — restraint, empty space and muted light.

Original story, layout and interaction work is combined with [Poly Haven CC0 art](https://polyhaven.com/license); see the detailed credits. No Edith Finch assets, interface artwork, dialogue or music are included. Sounds are synthesized locally and start only after entering the game. Bundled fonts include their OFL licenses under `public/fonts`.

## Licence

DogYears ships under two licenses, split by what the file is.

| What | License | Terms |
| --- | --- | --- |
| **Source code** — `src/*.js`, `src/forest/*.js`, `*.html`, `tools/`, `tests/`, `serve.mjs`, `desktop-app/` | [MIT](LICENSE) | use, modify and commercialise freely; keep the copyright notice |
| **Artwork and story content** — `public/forest/`, `public/models/`, `public/environment/`, `public/art/`, `public/icons/`, `screenshots/`, `docs/`, the DogYears name, and the screenplay, memories, episodes, journal and all story text in `src/story.js`, `src/memories.js`, `src/story-world.js`, `src/forest/` and `docs/STORY.md` | [All rights reserved](ARTWORK-LICENSE.md) | no reuse, redistributing, derivative works, commercial use or model training without written permission |

The Poly Haven assets stay CC0 and the fonts stay under the SIL OFL — see [THIRD_PARTY_ART.md](THIRD_PARTY_ART.md) and `public/fonts/`. Looking at the art and quoting a short excerpt with credit is fine; open an issue for permission to do anything else. See [ARTWORK-LICENSE.md](ARTWORK-LICENSE.md) for the exact scope and terms.
