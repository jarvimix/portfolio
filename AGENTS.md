# Notes for agents

- Read `README.md` (content rules) before changing text. Facts come from the vault file
  `~/Desktop/PARA-vault/01_Projects/Tyonhaku/03_Projektit.md`; never invent numbers or results.
- Commits are made in the owner's name. Do not add AI co-author lines.
- Commit only when asked. Never push without explicit approval for that push.
- After changes run `npm run build` (type check + build) and check the page in a browser.
- Keep the site fast and quiet: no client-side JavaScript, no animations, at most two font families.

## Astro

Astro docs: https://docs.astro.build. Start the dev server in the background:
`astro dev --background` (stop with `astro dev stop`).
