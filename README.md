# nicorioso.github.io

**English** · [Español](README.es.md)

Portfolio of Nicolas Rios Osorio, a junior full stack developer in Medellín, Colombia.

**Live site: [nicorioso.github.io](https://nicorioso.github.io/)**

[![Portfolio home page: tiled windows with square corners over an orange CRT background](docs/img/inicio-en.webp)](https://nicorioso.github.io/)

## What it is

A static, bilingual site that shows who I am, what I have built and how to contact me. Its design is inspired by the [Omarchy](https://omarchy.org) desktop: tiled windows, square corners, a monospaced font and a CRT background.

I develop it with Claude Code, under the rules in [AGENTS.md](AGENTS.md).

## Where to look

| To see | Open |
|---|---|
| The CRT background, in WebGL and GLSL | [`crt.ts`](src/background/crt.ts) and [`crt-shader.frag`](src/background/crt-shader.frag) |
| State shared by the interface, CSS and shader | [`desktop.ts`](src/lib/desktop.ts) |
| Typed content in two languages | [`site.ts`](src/data/site.ts) and [`i18n/index.ts`](src/i18n/index.ts) |
| Themes and styles, without a CSS framework | [`tokens.css`](src/styles/tokens.css) and [`retro-dom.css`](src/styles/retro-dom.css) |
| Build and deployment | [`deploy.yml`](.github/workflows/deploy.yml) |

## Decisions and trade-offs

### HTML first

Astro generates all the pages at build time. Only the navigation bar is hydrated, with Preact. The content and the links work without JavaScript.

**Cost:** any content change needs a new build. **Benefit:** the page can be read before any script loads.

### A background that stays out of the way

A single WebGL context draws the whole background at 24 frames per second, and at half resolution on high-density screens. It stops when the tab is hidden, when the visitor pauses it or when the system asks for reduced motion. Without hardware WebGL, a static version is drawn with Canvas 2D.

**Cost:** two renderers to maintain. **Benefit:** the effect does not depend on a graphics library or on the visitor having a GPU.

### Two languages checked by the compiler

Interface texts and profile data require English and Spanish. If a translation is missing, the build fails.

**Cost:** every text is written twice, in the same change. **Benefit:** neither version falls behind unnoticed.

### No external services

There are no analytics, CDN, remote fonts or third-party APIs. GitHub Pages only serves files.

**Cost:** no contact form and no visit data. **Benefit:** fewer things can fail, and the site does not track its visitors.

## Working with AI

Claude Code writes most of the code on this site. I decide what gets built, try the result and approve what is published. This is a real correction, from December 29, 2026.

1. **What Claude Code did.** It made each screenshot open at full size, as a plain link to the image ([`36694e6`](https://github.com/nicorioso/nicorioso.github.io/commit/36694e6)). It worked without JavaScript, but it left the page.
2. **What I found.** When I tried the published site, there was no easy way to close the image: I had to use the browser's back button. I asked for a fix.
3. **What changed.** The screenshot now opens in a window on the same page. It closes with a button, with Esc or by clicking outside ([`b975caf`](https://github.com/nicorioso/nicorioso.github.io/commit/b975caf)). It uses the browser's own `<dialog>`, with no new libraries, and the plain link still works without JavaScript.
4. **How it was checked.** Claude Code tested the three ways to close it in Chromium, on mobile and desktop sizes, and that the page stays where it was. I then tried it on my phone.

| Before: only the image | After: a window with a close button |
|---|---|
| <img src="docs/img/captura-antes.webp" width="300" alt="Mobile screen showing only the AstraMusic screenshot on a black background, with no buttons"> | <img src="docs/img/captura-despues-en.webp" width="300" alt="The same screenshot in a window with an orange border and a Close button, over the case study page"> |

## Limits per page

| Measure | Limit | Measured |
|---|---:|---:|
| First load | 200 KB | about 170 KB on the home page, the heaviest one |
| Compressed JavaScript | 25 KB | about 15 KB, including inline scripts |
| Layout shift (CLS) | 0.1 | 0 |
| LCP on a simulated mobile device | 2.5 s | about 2.1 s on the home page and the case studies |

Measured on December 29, 2026 on the live site, in Chromium and without cache. The LCP is the median of five loads at 412 px wide, with a slow 4G network (1.47 Mbps, 562 ms of latency) and a processor four times slower. The rest was measured at 1440 px.

**Checked automatically:** each push to `dev` checks types, internal links, matching languages and the JavaScript limit, without publishing ([`validate.yml`](.github/workflows/validate.yml)).

**Still to do:** the site has no automated interface tests, and there is no recorded test with a screen reader. The pending work is in [ROADMAP.md](ROADMAP.md) (in Spanish).

## Run it

It needs Node.js 22.23.4 or later. The deployment uses Node.js 24.

```sh
git clone https://github.com/nicorioso/nicorioso.github.io.git
cd nicorioso.github.io
npm ci
npm run dev      # development; also shows missing data
npm run build    # checks types and generates dist/
npm run preview  # serves dist/ as in production
npm run verify   # checks links, languages and JavaScript size in dist/
```

## Change the content

| What | Where |
|---|---|
| Profile, projects, experience, stack and links | `src/data/site.ts` |
| Case studies | `src/content/projects/{en,es}/<slug>.md` |
| Interface texts | `src/i18n/index.ts` |

- English is published at `/` and Spanish at `/es/`. A project with a `slug` needs its case study in both languages.
- A `null` value or a project with `draft: true` is shown in development and left out in production.
- Each `<section>` sets its background with `data-tone` (`accent`, `cool`, `deep` or `hot`) and `data-intensity` (0 to 1).
- `public/og.png` (1200 × 630) is the image shown when the site is shared. It is a fixed file: redo it if the name or the role changes.

## Publish

Work happens on `dev`. Each push to `main` builds and publishes the site with GitHub Actions. In **Settings > Pages > Source**, choose **GitHub Actions**.

The workflow gets the origin and the base path from GitHub, so the site also works under a subpath or with a custom domain.
