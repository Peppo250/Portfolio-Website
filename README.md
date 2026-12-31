# porchezhian.in

Source for my personal site, [porchezhian.in](https://porchezhian.in). A dependency-free static site generator: all content lives in `content.mjs`, and `build.mjs` turns it into plain HTML in `dist/`.

## Structure

| URL | Source |
| --- | --- |
| `/` | Home: hero, GitHub timeline, featured projects, testimonial, hubs |
| `/projects`, `/projects/<slug>` | `projects` in `content.mjs` (`featured: true` puts it on the home page) |
| `/projects/trost-district-arc` | `trost.mjs` with its own `public/assets/trost.css` and `trost.js` (`page: "trost"` in `content.mjs`) |
| `/projects/hrms` | `hrms.mjs` with its own `public/assets/hrms.css` (`page: "hrms"` in `content.mjs`); installers in `public/downloads/hrms/` |
| `/research`, `/research/<slug>` | `research` in `content.mjs` |
| `/experience`, `/experience/<slug>` | `experience` in `content.mjs` (`placeholder: true` hides an entry) |
| `/about` | `about()` in `build.mjs` (to be written) |

Static files (CSS, JS, favicon, PDFs) live in `public/` and are copied as-is.

## Develop

```bash
node build.mjs        # writes dist/
npx serve dist        # preview with clean URLs at http://localhost:3000
```

Node 18+ and no npm install needed.

## Deploy

Vercel reads `vercel.json`: build command `node build.mjs`, output `dist`, clean URLs. Add `porchezhian.in` (and `www`) as domains on the Vercel project. Project subdomains such as `tudari.porchezhian.in` stay on their own Vercel projects.
