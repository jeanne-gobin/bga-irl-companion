# Boardgame Arena — IRL Companion

A mobile prototype for the Boardgame Arena "play tabletop games in real life"
companion: discover a game, get a guided IRL setup, run a coached session, log
the result, and share it to your feed. Built on the **Tabletop Sketch** design
system. English UI with a live EN ⇄ FR toggle.

## How it's built

This is a **static, browser-rendered React prototype** — no build step:

- **React 18 + ReactDOM** are loaded from a CDN (UMD globals).
- The `.jsx` files are transpiled **in the browser** by Babel
  (`<script type="text/babel">`). They share components via global `window.*`
  scope rather than ES `import`/`export`.
- `index.html` is the entry point. Load order matters and is intentional:
  `i18n.jsx` → `primitives.jsx` → `diagrams.jsx` → `screens-*.jsx` → `app.jsx`.
- `app.jsx` mounts `<App />` into `#root` and routes between screens by state.

Because everything runs client-side, the app deploys as plain static files —
**there is nothing to bundle or compile.**

## Local development

```bash
npm install
npm run dev        # serves on http://localhost:3000 (static server)
```

`npm run dev` uses [`serve`](https://www.npmjs.com/package/serve). Any static
server works (`python3 -m http.server`, VS Code Live Server, etc.).

## Deployment (Vercel)

Deploys as a static site. `vercel.json` already configures this:
no framework, no build, output served from the repo root. See the deploy steps
your assistant provided, or Vercel → **Add New Project** → import this repo →
keep the settings from `vercel.json` → **Deploy**.

## Files

| File | Purpose |
|------|---------|
| `index.html` | Entry point — loads CDN React/Babel + all scripts |
| `app.jsx` | App shell, screen router, global state, phone frame |
| `primitives.jsx` | Shared UI (buttons, sheets, nav, icons, phone frame) |
| `diagrams.jsx` | Step diagrams for the IRL setup guide |
| `screens-*.jsx` | One file per screen group (discover, session, log, etc.) |
| `i18n.jsx` | DOM-walking EN→FR translation engine |
| `colors_and_type.css`, `app.css` | Design tokens + app styles |
| `images/` | Game covers and art |

## Vite (optional / future)

`vite.config.js` and the `*:vite` npm scripts are included for a future
migration to a real bundled build. They **won't work as-is** — the global-scope
`.jsx` files must first be converted to ES modules. The current static setup is
the supported path.
