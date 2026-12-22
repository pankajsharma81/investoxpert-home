# InvestoXpert Homepage

Responsive homepage built from the provided Figma design.

**Live demo:** https://investoxpert-home.vercel.app

## Tech stack
Next.js (App Router), React, TypeScript, Tailwind CSS

## Setup
```bash
git clone https://github.com/pankajsharma81/investoxpert-home.git
cd investoxpert-home
npm install
npm run dev
```
Open http://localhost:3000. For a production build, run `npm run build` and `npm start`.

## Structure
```
src/
  app/                  layout, page, global styles
  components/layout/    Header, Footer
  components/sections/  one component per homepage section
  components/ui/        reusable pieces
  data/                 static content
  types/                shared types
```

## Rendering approach
- Components are Server Components by default.
- `"use client"` is used only where state or DOM access is needed: search tabs, project filters, carousels and testimonials.
- `FeaturedProjects` calls `connection()`, so the page is rendered on the server for each request. It is wrapped in `Suspense` to show a loading state.
- Project data is local and stands in for an API.
- A marketing page like this could be static in production. Request-time rendering is used here to demonstrate SSR.

## Responsiveness
No mobile or tablet designs were found, so those layouts are my own adaptation of the desktop design.

## Assumptions and limitations
- Search, enquiry and "view" buttons are visual only.
- Video testimonials switch photos because no video files were provided.
- "Resendential" in the design was corrected to "Residential".