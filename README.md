# Koi Sushi

Premium sushi restaurant website built with Next.js, TypeScript, and Tailwind CSS.

## Features

- Full-screen cinematic hero section
- About, menu, gallery, reservations, testimonials, contact, and footer sections
- Category filtering for the menu
- Gallery lightbox
- Reservation form with validation
- Floating AI assistant chat widget with text and voice input/output
- Mock backend API at `/api/chat` for easy LLM integration later

## Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## AI Assistant Hookup

The chat widget sends messages to `POST /api/chat`. The current implementation uses `src/lib/ai.ts` and the `getAIResponse(message)` placeholder.

To connect a real model later, replace the logic inside `getAIResponse` or have `src/app/api/chat/route.ts` forward the request to your preferred API provider.

## Project Structure

- `src/app` - app router pages, layout, globals, and API route
- `src/components` - reusable sections and UI pieces
- `src/data` - content, menu data, testimonials, and navigation
- `src/lib` - backend helpers and AI placeholder logic

## Notes

- Images currently use hosted Unsplash URLs as high-quality placeholders.
- The site is designed to be fully responsive and visually optimized for a dark gold/red luxury theme.
