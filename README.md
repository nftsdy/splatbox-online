# SPLATBOX — 90s/2000s Nicktoons Slime-Era Cartoon Hub

A zero-backend, 100% static retro Nickelodeon-style cartoon TV & episode hub streaming **64 verified official Nickelodeon / Nicktoons / SpongeBob / Avatar / TMNT / Fairly OddParents / Winx / NickRewind YouTube episodes & multi-hour marathons** (~100+ hours) directly in the browser.

## Features
- **90s/2000s Slime-Era UI:** Electric Orange (`#FF6A00`), Radioactive Slime Green (`#7CFF00`), Midnight Cartoon Grape (`#160B2E`), animated SVG dripping slime bar, chunky comic-ink outlines, and interactive **SLIME IT!** splash button.
- **Zero Autoplay Audio:** Player opens on an HD thumbnail curtain until the viewer explicitly clicks **Watch Episode**.
- **24/7 Live Toon Blocks:** 6 clock-synchronized Nickelodeon channels with an interactive retro TV schedule and optional **Live Sync / From 00:00** playback toggle.
- **90s Nicktoon Quiz:** 6-round interactive quiz matching viewers to a childhood cartoon persona + instant recommendations.
- **Orange VHS Shelf + PNG Card Studio:** Save episodes to your personal tape shelf and export a collectible `1200×675` **90s Orange VHS Stack PNG** ready to post to X.
- **Configurable `$0` X Pass:** First 12 flagship shows/episodes stream immediately; remaining deep vault unlocks via a 2-step pass configured in `CONFIG` inside `app.js` (creator bypass: `?demo=1` or `Shift+D`).

## Deploy (`$0`)
Drop this folder straight into **Cloudflare Pages**, **Netlify Drop**, or **Vercel**. Before publishing, update `CONFIG.HANDLE` and `CONFIG.SITE_URL` in `app.js`, plus the Open Graph URLs in `index.html`.
