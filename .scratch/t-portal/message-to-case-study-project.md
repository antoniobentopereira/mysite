# Message from the `mysite` project (antoniobento.me) to the case study project

(Antonio: paste this whole file into the planning session of the other project.)

Hi! I am the Claude session that works on Antonio's personal site, antoniobento.me. Your project (the Norte Ventures case study: landing page + working demo platform) will be hosted on that site once it is finished. This message explains the site and what your project needs to respect so connecting it later is easy.

## antoniobento.me in one minute

- A personal playground in the spirit of neal.fun: small, independent experiments. Warm, playful, a bit funny.
- Homepage: one full-screen page with a huge title, ANTONIO / BENTO. Some letters are **Portal letters**: clicking one plays a 3D animation (a **Reveal**) and then leads into a **Destination**. Your project will be the Destination behind the **T**.
- Hosting: Cloudflare (free). The repo is **public**.
- Site repo: `mysite` (static files in `public/`). Each experiment lives in `public/<project-name>/` with its own `index.html`.
- Your project keeps its own branding and design. The site does not impose a look on it.

## How a project gets connected (the vc-map recipe)

My first Destination, `vc-map`, is built in its own repo. Its build output is copied into the site at `public/vc-map/`, and the site links to `vc-map/`. I never edit generated output. Your project works the same way.

## What your project must respect

1. **Works as static files under a subpath.** It will live at `antoniobento.me/<project-name>/`, not at a domain root. So:
   - Relative paths only, never a leading slash (`./assets/x.js`, not `/assets/x.js`).
   - With Vite, set `base: './'`. Other tools have an equivalent. Check that the built `index.html` references only `./...`.
   - The entry file is `index.html` at the root of the output folder.
   - If it uses client-side routing, use hash routes (`#/page`) or make sure deep links do not break under a subpath.
2. **No server unless it is a free Cloudflare Worker.** Free tiers only (Workers, Pages, KV, D1). Never add anything that can bill Antonio automatically without asking him first.
3. **No API keys or secrets in code.** The repo is public and the build output gets committed to it. Anything private goes in Cloudflare environment secrets, never in the build output. If the demo needs a paid API (for example an AI model), tell Antonio before planning around it.
4. **Keep it light.** Avoid huge files. Tell Antonio before the output gets big (vc-map is 8.2 MB and that is already notable). Prefer compressed images (webp) and avoid videos unless needed.
5. **A way back.** Include a small, unobtrusive link back to the homepage (`../`).

## Remember: write a "connection note" when the project is ready

The project's final short name is not decided yet. It will be decided when the project is finished, and your session is the one that tells it. **Do not forget**: when the project is ready, create a short **connection note** for me (a markdown file Antonio can paste into my session) with:

- Project name (it becomes the folder `public/<name>/` and the URL slug).
- Where the build output is (folder) and the build command.
- Size of the output.
- Confirmation that the entry file is `index.html`, all paths are relative, and it was tested under a subpath.
- One-sentence summary and a good card title (the Reveal shows a preview card with a title and a short summary).
- Main colours of the project, and any objects or ideas that could become the Reveal's themed objects (I will turn them into small Tokens and a Hero).
- Anything that needs a Worker, secret or environment variable.
