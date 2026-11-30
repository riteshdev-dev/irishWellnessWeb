# IRIS Wellness — Public Website (`irisWellnessWeb`)

Public marketing website for IRIS Wellness. Content is loaded from the existing `spaTherapistBe` API and managed in the existing Admin Panel (`spaTherapistFe`).

This application does **not** include login, courses, assessments, or certificates. Those remain in the certification portal.

## Technology stack

- React 19, TypeScript, Vite
- Tailwind CSS
- React Router DOM
- Lucide React
- Framer Motion

## Architecture

```text
irisWellnessWeb/          Public website (this app, port 5174)
spaTherapistFe/           Certification portal + Admin CMS (port 5173)
spaTherapistBe/           Shared Node.js API + PostgreSQL (port 5000)
```

## Installation

```bash
npm install
```

Copy environment variables:

```bash
copy .env.example .env
```

```env
VITE_API_BASE_URL=http://localhost:5000
VITE_CERTIFICATION_PORTAL_URL=http://localhost:5173
```

## Development

```bash
npm run dev
```

The dev server uses port **5174** to avoid conflicting with the certification portal on **5173**.

## Production build

```bash
npm run build
npm run preview
```

## Local system startup

From three terminals:

```bash
# spaTherapistBe
npm run migrate
npm run dev

# spaTherapistFe
npm run dev

# irisWellnessWeb
npm run dev
```

Admin CMS: sign in as an existing ADMIN user at `http://localhost:5173`, then open **Website Management**.

## Public API

The website reads published content from:

- `GET /api/website/home`
- `GET /api/website/about`
- `GET /api/website/services`
- `GET /api/website/services/:slug`
- `GET /api/website/training-programs`
- `GET /api/website/training-programs/:slug`
- `GET /api/website/events`
- `GET /api/website/events/:slug`
- `GET /api/website/blogs`
- `GET /api/website/blogs/:slug`
- `GET /api/website/gallery`
- `GET /api/website/testimonials`
- `GET /api/website/faqs`
- `GET /api/website/legal/:slug`
- `GET /api/website/settings`
- `POST /api/website/contact-enquiries`
- `POST /api/website/events/:id/register`

Draft, archived, and unapproved content is not returned by these endpoints.

## Certification portal integration

All certification buttons use `src/config/env.ts` (`CERTIFICATION_PORTAL_URL`). Do not hardcode portal URLs in components.

## SEO note

This is a client-rendered React app. Search engines receive a limited first paint until JavaScript runs. For production SEO, consider prerendering or SSR later.

## Images and licensing

Use CMS uploads or royalty-free images. A local fallback hero image is included for development. External image URLs should be avoided unless they are stable and licensed.

## Troubleshooting

- **CORS errors**: set `WEBSITE_ORIGIN=http://localhost:5174` on the backend (or rely on the default in `env.ts`).
- **Empty homepage sections**: publish content in Admin → Website Management.
- **API unreachable**: confirm `spaTherapistBe` is running on port 5000 and `VITE_API_BASE_URL` matches.
