# Alhoda

The Alhuda Tutors website ([alhudatutors.com](https://alhudatutors.com)), rebuilt from WordPress/Elementor as a Next.js site.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (also type-checks)
```

## Where things live

| What | File |
| --- | --- |
| Phone, email, WhatsApp, booking link, social links | `lib/site.ts` (`site`) |
| Courses: card text, modules, **price plans** | `lib/site.ts` (`courses`) |
| Stats, features, FAQs, testimonials, Qari team | `lib/site.ts` |
| Blog posts | `content/posts.json` |
| Privacy Policy / Terms text | `content/legal.json` |
| Images and videos | `public/images`, `public/videos` |
| Pages | `app/` (one folder per URL; course pages share `app/[course]/page.tsx`) |
| Reusable sections | `components/` |

URLs match the old WordPress site (`/about-us/`, `/noorani-qaida/`, `/quran-learning-guides/<post>/`, …) so existing links and search results keep working.

## Contact form

The free-trial forms post to `app/api/contact/route.ts`, which emails the enquiry using [Resend](https://resend.com). Set these environment variables in your host (e.g. Vercel → Project → Settings → Environment Variables):

| Variable | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | yes | API key from resend.com |
| `CONTACT_TO_EMAIL` | no | Where enquiries go (default `contact@alhudatutors.com`) |
| `CONTACT_FROM_EMAIL` | no | Sender, e.g. `Alhuda Tutors <website@alhudatutors.com>` (domain must be verified in Resend) |

Without `RESEND_API_KEY`, the form shows a message asking visitors to use WhatsApp instead.

## Deploy

Import this GitHub repo in [Vercel](https://vercel.com/new), add the environment variables above, and deploy. Then point the `alhudatutors.com` domain at Vercel.
