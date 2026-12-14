# SASMIRA college website

Static site (HTML, CSS, JavaScript). No build step.

- `public/` holds everything that gets served: `index.html`, `assets/` and `packs/` (the scroll-film frames).
- `wrangler.jsonc` tells Cloudflare Workers to serve the `public/` folder.

Deploy: connect this repo to a Cloudflare Worker. Leave the build command empty; the deploy command is `npx wrangler deploy`.
