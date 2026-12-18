# Filoxenia Repo Notes

This is a static Filoxenia landing page.

- `index.html` is the default English page.
- `el/index.html` is the Greek page.
- The live site is `https://philoxenia.hustlehours.com` and is built from another, private repo. This repo is the design sandbox.
- `vercel.json` redirects the public address `filoxenia.vercel.app` to the live site with a 301, so search engines keep one address. Branch preview addresses on Vercel still serve this repo.
- On those preview addresses, `vercel.json` redirects visitors from Greece to `/el/`.
- Keep copy, layout, behavior, and asset changes in sync across both language pages unless the user explicitly asks for one locale only.
- After making changes, always prompt the user to review the rendered page in the browser before finalizing.
