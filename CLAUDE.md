# עלווה – two static sites

- `src/portfolio.dc.html` → `portfolio/` → https://alva.segalautomations.com
  (also the Claude Design artifact https://claude.ai/artifact/6S6NMcbMRyYbbqxtfjhUEz)
- `src/sales.dc.html` → `sales/` → https://alva-sales.segalautomations.com
  (also the artifact https://claude.ai/artifact/A8tvCjqLkygcFMw3UVAYpg)

## Making a change
1. Edit the source in `src/` (for the portfolio, keep the Design artifact in sync: publish the same file to it).
2. Run `python3 tools/build.py` — rebuilds `portfolio/` and `sales/`.
3. Commit and push to a working branch, never straight to `main`. When both Cloudflare builds finish, send the
   user the test links on the live domain (their internet filter blocks `pages.dev` and new subdomains):
   `https://alva.segalautomations.com/test/portfolio~<alias>/` and `.../test/sales~<alias>/`, where `<alias>` is
   the branch name in lowercase, every other character as `-`, cut to 28 characters. The user has the password;
   only its hash is in `tools/assets/test_worker.js`. Never put the password in the repo.
   Add screenshots. Fallback: `python3 tools/preview.py` makes one HTML file per site to download and open in a browser.
4. Merge to `main` only after the user explicitly approves. That publishes the live sites: project `alva`
   serves `portfolio/`, project `alva-sales` serves `sales/`. No manual upload.
   Security headers: `tools/assets/_headers`.

A change asked for "both" versions must be made in both `src/` files.
New images: upload to the artifact, add `<blob id>: <name>.webp` to `tools/blobmap.json`
and the file to `tools/assets/img/`.

## שפה ותקשורת
- לענות למשתמש תמיד בעברית.
- כשמופיע מונח טכני באנגלית, להסביר אותו בעברית בשורה אחת.
