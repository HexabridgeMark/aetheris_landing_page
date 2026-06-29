# Aetheris

https://aetheris-landing.netlify.app/

Aetheris is a Next.js 15 app that generates enterprise energy strategy proposals with the Gemini API. The frontend submits a consultation form to a server-side route, which keeps the Gemini API key private and returns a structured proposal for the UI to render.

## Local development

Prerequisites:

- Node.js 22
- npm 10 or later

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Create `.env.local` from `.env.example` and set:

```bash
GEMINI_API_KEY=your_gemini_api_key
```

The app runs at [http://localhost:3000](http://localhost:3000).

## Deploy on Netlify

This repo is configured for Netlify's current Next.js runtime.

1. Import the repository into Netlify.
2. Set `GEMINI_API_KEY` in Project configuration > Environment variables.
3. Deploy with the default build settings from `netlify.toml`.

Netlify will run:

```bash
npm run build
```

and publish:

```bash
.next
```

The `/api/proposal` route runs server-side, so keep `GEMINI_API_KEY` private and do not expose it as a `NEXT_PUBLIC_` variable.
