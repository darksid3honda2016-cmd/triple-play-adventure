# Triple-Play Adventure — v0.1 beta

One portrait mobile adventure: **Mystic Burst** , **Frostline Rush** (endless 3D runner) and **Forgotten Secrets** , sharing one profile, economy, map and save.

## Play (GitHub Pages)
Repo **Settings → Pages → Deploy from a branch → main → /docs → Save**. After a minute or two:
https://darksid3honda2016-cmd.github.io/triple-play-adventure/

## Develop
    npm install
    npm run build      # writes docs/index.html
    npx serve docs
Commit `index.html` and `docs/` to deploy. Pages works from either main / (root) or main /docs. Edit the page template in `src/template.html`.

- Snow Rush characters: Snowman (default), Santa Claus and the trail riders, all original 3D models in `src/hero.js`

- Hidden objects use five painted scenes plus five full-size ones (`src/img/`); hotspots in `src/scenes.js`, animation in `src/scenefx.js`

## Layout
- `src/cor## v0.2
- Main menu built from the supplied artwork (`src/assets/menu.jpg`) with live buttons, stats and effects
- Level road: 500 generated levels, 3 stages each, difficulty scaling with level
- Countdown timers, falling ceiling, real-time energy (1 per 5 min) and daily countdown
- Concealed hidden objects with zoom; synthesised music and effects

- Snow Rush characters: Snowman (default), Santa Claus and the trail riders, all original 3D models in `src/hero.js`

## Layout
`src/core.js` progression · `src/main.js` screens and road · `src/burst.js`, `src/rush.js`, `src/secrets.js` modes · `src/audio.js` sound · `src/icons.js` icons

Levels are procedurally generated and have not all been balance-tested. Test on a real iPhone.
