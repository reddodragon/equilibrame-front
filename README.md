This is a [Next.js](https://nextjs.org) project for Equli's storefront, built with the App Router, TypeScript, and Tailwind CSS v4.

## Getting Started

Install dependencies and run the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Environment Variables

Create `E:\MisProgramas\equli\equli-web\.env.local` from `E:\MisProgramas\equli\equli-web\.env.local.example`.

- `NEXT_PUBLIC_API_URL` must point to `http://localhost:3001/api`.
- `NEXT_PUBLIC_GOOGLE_AUTH_URL` must point to `http://localhost:3001/api/auth/google`.
- Why: this scaffold does **not** define `rewrites` in `E:\MisProgramas\equli\equli-web\next.config.ts` and does **not** expose equivalent Next API routes, so `/api` on the frontend would hit Next itself instead of the Nest backend.
- We keep `NEXT_PUBLIC_*` because these values are intentionally consumed by browser code in Next.js 16.

## Verification

Do not run `npm run build` for scaffold repairs.

Use:

```bash
npm run lint
npx tsc --noEmit
```

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.
