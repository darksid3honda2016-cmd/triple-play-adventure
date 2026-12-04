# Triple-Play Adventure — v0.1 beta

One portrait mobile adventure: **Mystic Burst** (5 levels), **Frostline Rush** (endless 3D runner) and **Forgotten Secrets** (3 scenes), sharing one profile, economy, map and save.

## Play (GitHub Pages)
Repo **Settings → Pages → Deploy from a branch → main → /docs → Save**. After a minute or two:
https://darksid3honda2016-cmd.github.io/triple-play-adventure/

## Develop
    npm install
    npm run build      # writes docs/index.html
    npx serve docs
Commit `index.html` and `docs/` to deploy. Pages works from either main / (root) or main /docs. Edit the page template in `src/template.html`.

## Layout
- `src/core.js` save, progression, rewards, achievements, UI helpers, audio
- `src/main.js` menus, world map, profile, inventory, collection, daily, settings
- `src/burst.js`, `src/rush.js`, `src/secrets.js` the three modes
- `src/art.js`, `src/style.css` procedural art and interface
- `docs/` built game (hosted)

## Choices that differ from the blueprint
JavaScript instead of TypeScript; Canvas 2D + Three.js instead of Phaser; localStorage instead of IndexedDB; no Vite (esbuild). A web manifest is included, but there is no offline service worker or app icon yet.
All art and audio are generated in code. Visuals are stylized placeholders-in-progress, not yet premium sculpted 3D: models, textures, character animation and recorded audio are the next milestone.

## iPhone test checklist
- [ ] Loads in Safari; nothing hidden behind Dynamic Island or home bar
- [ ] No pinch or double-tap zoom
- [ ] Burst: drag to aim, release to fire, bomb, prism, swap, 5 levels
- [ ] Rush: swipe all four directions, pause, restart, frame rate
- [ ] Secrets: tap objects, clues, hints, 3 scenes
- [ ] Progress survives closing the tab
- [ ] Sound toggles; game pauses when app is backgrounded
- [ ] Settings → Tester mode unlocks every level

Test in headless Chromium only so far; not yet verified on a physical iPhone.
