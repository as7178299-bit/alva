# עלווה – two static sites

- `src/portfolio.dc.html` → `portfolio/` → https://alva.segalautomations.com
  (also the Claude Design artifact https://claude.ai/artifact/6S6NMcbMRyYbbqxtfjhUEz)
- `src/sales.dc.html` → `sales/` → https://alva-sales.segalautomations.com
  (also the artifact https://claude.ai/artifact/A8tvCjqLkygcFMw3UVAYpg)

## Making a change
1. Edit the source in `src/` (for the portfolio, keep the Design artifact in sync: publish the same file to it).
2. Run `python3 tools/build.py` — rebuilds `portfolio/` and `sales/`.
3. Commit and push to a working branch, never straight to `main`. The user's internet filter
   blocks new links, so do not rely on Cloudflare preview links. Run `python3 tools/preview.py` and send the
   user, in the chat, the `preview/*.html` file of each changed site plus desktop and phone screenshots.
   Tell the user to download the HTML file and open it in a browser: the app's side pane does not run it properly.
4. Merge to `main` only after the user explicitly approves. That publishes the live sites: project `alva`
   serves `portfolio/`, project `alva-sales` serves `sales/`. No manual upload.
   Security headers: `tools/assets/_headers`.

A change asked for "both" versions must be made in both `src/` files.
New images: upload to the artifact, add `<blob id>: <name>.webp` to `tools/blobmap.json`
and the file to `tools/assets/img/`.

## שפה ותקשורת
- לענות למשתמש תמיד בעברית.
- כשמופיע מונח טכני באנגלית, להסביר אותו בעברית בשורה אחת.
