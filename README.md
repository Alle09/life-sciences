# Life Sciences – Biotrix Life Sciences website

Photo-led static B2B homepage (HTML, CSS, JavaScript). No build step. Responsive for mobile, tablet and desktop.

## Structure
- `index.html` – page layout
- `css/styles.css` – styling and brand colours (`:root`)
- `js/main.js` – categories, product data and specs (from the Biotrix catalogue), menus, search, form checks
- `img/` – product photos (`<product-id>.jpg`), `logo.jpg`, `helix.jpg`

## Run locally
Open `index.html`, or run `python3 -m http.server` and visit http://localhost:8000

## Publish for a demo (GitHub Pages)
Settings → Pages → Deploy from branch → `main` / root.

## Editing
- Add or change a product: edit the `P` list at the top of `js/main.js` and add `img/<id>.jpg`.
- Replace the logo: overwrite `img/logo.jpg` (or change the `<img>` in `index.html`).
- Contact details: footer in `index.html`.

## Enquiry form (important)
The form validates input in the browser but has **no backend in this repo**, so submissions are not stored or emailed. Connect a server-side endpoint or form service before going live and re-validate every field on the server.

## Security notes
- Content-Security-Policy meta tag limits scripts, styles, images and connections to this site (plus Google Fonts). Update `connect-src` / `form-action` if you add a backend.
- Page content is built with `textContent`, never `innerHTML`.
- Never commit keys or passwords.

## Images
Product photos were taken from the Biotrix catalogue PDF and are low resolution. Replace them with original photography when available.
