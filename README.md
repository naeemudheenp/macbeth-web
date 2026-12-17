# bckup — marketing site

The public site for **bckup** (bckup.net), the platform for professional
wedding and event photographers: live event galleries, client sharing, guest
"Find my photos", and an archive on drives the photographer owns (the bckup
Box). Never use the internal code name "Macbeth" in anything public.

- **Framework:** Next.js 16 (App Router) + React 19. Read `node_modules/next/dist/docs/` before changing code.
- **Styling:** Tailwind CSS v4 import + a hand-written stylesheet (`src/app/globals.css`). The home page uses the `h-` classes at the end of it.
- **Book a demo:** the modal posts a phone number to `{NEXT_PUBLIC_CORE_URL}/api/public/demo-requests`.
- **No pricing on the site:** prices are given on the demo call.

## Pages

- `/` home: hero, Events, clients and guests, your archive, Book a demo
- `/compare`, `/privacy`, `/terms`

## Environment

- `NEXT_PUBLIC_CORE_URL`: Core API base URL (Book a demo)
- `NEXT_PUBLIC_STUDIO_URL`: Studio URL; shows "Sign in" in the header when set

## Local development

```bash
npm install
npm run dev   # http://localhost:3000
```
