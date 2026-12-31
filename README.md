# Wildlands Online website

The landing page of **Wildlands Online**, a card-summoning anime MMORPG for Android. Made with Vue 3 and Vite.

![The first screen of the website](docs/preview.jpg)

## Run it on your computer
You need [Node.js](https://nodejs.org) 22 or newer.

```bash
npm install
npm run dev
```

Open the address it prints. `npm run build` makes the finished site in `dist/`.

## Change the content
No design knowledge needed. All text sits in small files in `src/data/`:

| File | What is in it |
| --- | --- |
| `site.js` | Google Play link, email, privacy page, social links. An empty value hides its button |
| `news.js` | Updates, guide and FAQ. The first entry is the newest |
| `roadmap.js` | The road to launch. Move a step by changing its `state` to `done`, `now`, `next` or `later` |
| `game.js` | Classes, pets, packs, giants, maps and the feature list |
| `media.js` | Screenshots in the gallery |

Pictures are in `public/img/`. A gallery picture needs two sizes: `shot-name.webp` (1800 px wide) and `shot-name-m.webp` (900 px wide).

## Keep it in step with the game
Every game update also gets a news entry in `news.js`, and new numbers or features go into `game.js` and `roadmap.js`. Show only what is really in the game.

## Put it online
**GitHub Pages:** in the repository open Settings, Pages, and choose *GitHub Actions* as the source. Every push to `main` then publishes the site. Pages is free for public repositories.

**Vercel, Netlify or Cloudflare Pages:** connect the repository. Build command `npm run build`, output folder `dist`.

After choosing the final address, put the full address of `share.jpg` in the `og:image` line of `index.html`, so links look good when shared.

## How it is built
- One component per section in `src/components/`, all colours and type in `src/style.css`.
- The hero lets visitors tap a card and summon a pet, like in the game.
- Fonts (Bagel Fat One, M PLUS Rounded 1c) are included. Nothing is loaded from other websites and there is no tracking.
- Works on phones, with the keyboard, and with reduced motion switched on.

Characters, monsters and screenshots are original art from the game. All rights reserved.
