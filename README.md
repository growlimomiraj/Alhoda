# Alhoda

The Alhuda Tutors website ([alhudatutors.com](https://alhudatutors.com)), served by Next.js.

The front end is an exact mirror of the original WordPress/Elementor site: the same HTML, CSS, JavaScript, fonts, images, animations, menus, carousels and accordions, at the same URLs. Only the parts that needed a WordPress server were replaced:

| WordPress feature | Replacement |
| --- | --- |
| Elementor "Lead form" (free trial / contact forms) | `app/wp-admin/admin-ajax.php/route.ts` — same validation and messages, emails the lead via Resend |
| Blog comment form | `app/wp-comments-post.php/route.ts` — emails the comment for moderation, returns to the post |
| 404 page | `app/[...slug]/route.ts` — the theme's own 404 page with a 404 status |
| Cloudflare email protection | emails written out as plain `mailto:` links |
| `Alhuda.mov` (86 MB) on About Us | same video as web-optimised `Alhuda.mp4` (20 MB) |

## Run it locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
```

## Where things live

| What | Where |
| --- | --- |
| Pages | `public/<url>/index.html` (home page: `public/index.html`) |
| Theme, plugin CSS/JS, fonts | `public/wp-content/`, `public/wp-includes/` (same paths as WordPress) |
| Images and videos | `public/wp-content/uploads/` |
| List of page URLs | `mirror-routes.json` (used by `next.config.ts` to serve each page at its URL) |

## Updating the site

Make changes in WordPress as before, then re-mirror and commit:

```bash
node scripts/mirror.mjs
```

This re-downloads every page and asset into `public/`, updates `mirror-routes.json` and the 404 page (`lib/not-found-html.ts`). If the About Us video changes, re-encode it to `public/wp-content/uploads/2026/07/Alhuda.mp4`.

Small text fixes can also be made directly in the page's `index.html`.

## Form emails

Set these environment variables in your host (e.g. Vercel → Project → Settings → Environment Variables):

| Variable | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | yes | API key from [resend.com](https://resend.com) |
| `CONTACT_TO_EMAIL` | no | Where leads go (default `contact@alhudatutors.com`; comma-separate several) |
| `CONTACT_FROM_EMAIL` | no | Sender, e.g. `Alhuda Tutors <website@alhudatutors.com>` (domain must be verified in Resend) |

Without `RESEND_API_KEY` the form shows Elementor's "Your submission failed because of a server error." message.

## Deploy

Import this GitHub repo in [Vercel](https://vercel.com/new), add the environment variables above, and deploy. Then point the `alhudatutors.com` domain at Vercel.
