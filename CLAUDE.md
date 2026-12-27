# עלווה – two static sites

- `src/portfolio.dc.html` → `portfolio/` → https://alva.segalautomations.com
  (also the Claude Design artifact https://claude.ai/artifact/6S6NMcbMRyYbbqxtfjhUEz)
- `src/sales.dc.html` → `sales/` → https://alva-sales.segalautomations.com
  (also the artifact https://claude.ai/artifact/A8tvCjqLkygcFMw3UVAYpg)

## Making a change
1. Edit the source in `src/` (for the portfolio, keep the Design artifact in sync: publish the same file to it).
2. Run `python3 tools/build.py` — rebuilds `portfolio/` and `sales/`.
3. Commit and push to `main`. Cloudflare Pages builds on every push: project `alva` serves `portfolio/`,
   project `alva-sales` serves `sales/`. No manual upload. Security headers: `tools/assets/_headers`.

A change asked for "both" versions must be made in both `src/` files.
New images: upload to the artifact, add `<blob id>: <name>.webp` to `tools/blobmap.json`
and the file to `tools/assets/img/`.

## שפה ותקשורת
- לענות למשתמש תמיד בעברית.
- כשמופיע מונח טכני באנגלית, להסביר אותו בעברית בשורה אחת.
