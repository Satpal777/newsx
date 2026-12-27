# NewsX

## Preview

[![NewsX homepage with the outlined title and scroll control](screenshots/preview.jpg)](screenshots/preview.jpg)

The screenshot shows the first viewport of the local Next.js development server.

NewsX is a minimal news landing experience built with Next.js and Tailwind CSS.

The current homepage uses a bold sketch-inspired visual system with crisp borders,
offset layers, and a restrained blue, black, and white palette. Visitors can
scroll from the NewsX hero to a playful call-to-action that links to `/news`.

## Current Work

- Build a responsive landing page at `/`
- Keep the landing page statically generated
- Provide an accessible arrow control for scrolling to the CTA section
- Provide one clear CTA that navigates to `/news`
- Use existing theme tokens and avoid gradients or glow effects

The `/news` route has not been implemented yet.

## Static Generation

The homepage explicitly uses:

```ts
export const dynamic = "force-static";
```

This makes the `/` route statically generated during `next build`. The build
output marks it with `○`, meaning it is prerendered as static content.

## Tech Stack

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS 4
- Geist fonts through `next/font`

## Development

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Verification

Run the project checks before shipping:

```bash
npm run lint
npm run build
```

## Important Files

- `app/page.tsx`: statically generated landing page
- `app/globals.css`: Tailwind setup and NewsX theme colors
- `app/layout.tsx`: root layout, metadata, and fonts
