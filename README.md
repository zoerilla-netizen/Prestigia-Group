# Prestigia Group Consulting — Corporate Website

Static website for **Prestigia Group Consulting** (Prestigia Group LLC).
Plain HTML, CSS and JavaScript. No framework, no build step, no paid dependencies.

## Deploy (GitHub + Vercel)

1. Create a new, empty GitHub repository.
2. Upload the **contents** of this folder to the repository root (so `index.html` and `vercel.json` sit at the top level), then commit.
3. In Vercel: **Add New → Project → Import** the repository.
   - Framework Preset: **Other**
   - Build Command: *leave empty*
   - Output Directory: *leave empty* (root)
4. Click **Deploy**.
5. Add your domain: **Project → Settings → Domains** → add `www.prestigiaconsulting.com` and `prestigiaconsulting.com`. Set the apex domain to redirect to `www` (all canonical URLs, the sitemap and structured data use `https://www.prestigiaconsulting.com`). Follow Vercel's DNS instructions at your registrar.

`vercel.json` enables clean URLs (`/about` instead of `/about.html`) and sets security and cache headers.

## Preview locally

Clean URLs require a server that maps `/about` to `about.html`:

```
npx serve .
```

## Structure

```
index.html  about.html  technology.html  healthcare.html
partnerships.html  contact.html  privacy.html  404.html
assets/css/styles.css      all styling
assets/js/main.js          mobile menu, header state, subtle reveals, contact form
assets/img/                optimized WebP photography + og-image.jpg
assets/brand/              official logo and compass monogram (originals + web sizes)
assets/fonts/              self-hosted Montserrat + Inter (SIL Open Font License, licenses included)
favicon.ico, favicon-32.png, apple-touch-icon.png, icon-192.png, icon-512.png, site.webmanifest
sitemap.xml  robots.txt  vercel.json
```

## Contact form

The inquiry form opens the visitor's own email application with a pre-addressed, pre-filled message to wilmane@prestigiaconsulting.com. The website never transmits or stores form data, and the page says so. To receive submissions directly instead, connect a form service (for example Formspree or a Vercel function with an email provider) and update the privacy policy accordingly.

## Editing

- Text lives directly in each `.html` file. The header and footer are repeated on every page; change all pages when editing them.
- After adding or renaming pages, update `sitemap.xml`.
- Keep the SAM.gov status on the About page current.
