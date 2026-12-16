# Robotrek: Retranslated - ROM Patcher

Static React 19 + Vite web app, served at <https://robotrek.ing>, that builds a patched Robotrek ROM entirely in the browser. The ROM you select never leaves your machine.

## How it works

1. `npm run generate-package` (repo root) reads the `@gaialabs/robotrek-baserom` database and base files plus `modules/` and writes two static files to `site/public/data/` (gitignored):
   - `summary.json`: project name, version, release notes, module manifest, expected ROM CRC, file types, package hash.
   - `rom-package.json`: full database, base ROM files and every module's files.
2. The site loads `summary.json`, validates the user's ROM by CRC32 (Robotrek (USA), unheadered), lets the user pick modules, then `RomGenerator` from `@gaialabs/core` builds the ROM in the browser (`base` module first, then selections).
3. The result is downloaded as `Robotrek - Retranslated.smc`.

## Development

```bash
# repo root
npm install
npm run generate-package

# site
cd site
npm install
npm run dev        # http://localhost:3000/
npm run type-check
npm run build      # output in site/dist
```

Re-run `npm run generate-package` whenever `modules/` or the baserom package changes.

## Adding a module option

1. Add the module folder under `modules/<name>/` (patch `.asm` files).
2. Add an option entry (`{ "name": ..., "module": "<name>", "description": ..., "default": false }`) to a group in `modules/manifest.json`. Optional `image` refers to a file in `site/public/images/`.
3. Regenerate the package and rebuild the site.

`modules/base` is always applied and must not be listed in the manifest.

## Deployment

`.github/workflows/deploy.yml` builds the package and the site and publishes `site/dist` to GitHub Pages on every push to `main`.

Custom domain `robotrek.ing`:

- Repo Settings > Pages > Source: **GitHub Actions**, Custom domain: `robotrek.ing`, then enable **Enforce HTTPS** once the certificate is issued.
- DNS (apex): `A` records `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` (and optionally the matching `AAAA` records `2606:50c0:8000::153` to `2606:50c0:8003::153`).
- DNS (`www`): `CNAME` to `azarem.github.io`.
- `site/public/CNAME` keeps the domain bound to the site.
