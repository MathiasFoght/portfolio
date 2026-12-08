# Portfolio

Mathias Foght's portfolio, built with Next.js, TypeScript, and CSS Modules.

## Getting Started

Install the dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Scripts

- `npm run dev` starts the local development server.
- `npm run build` creates a production build.
- `npm run start` serves the production build.
- `npm run lint` runs ESLint.
- `npm run format` formats the repository with Prettier.

## Configuration

The contact endpoint uses Resend and expects these environment variables:

- `RESEND_API_KEY`
- `RESEND_FROM`
- `RESEND_TO` (optional; defaults to the portfolio owner's email)
