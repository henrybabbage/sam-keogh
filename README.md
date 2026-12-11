## Sam Keogh

This is a website for the artist Sam Keogh.

This is a [Next.js](https://nextjs.org/) App Router site built with Next.js 16, React 19, TypeScript, Panda CSS, and [Sanity](https://www.sanity.io/) for structured content and the embedded Studio.

### Configuration

Use Node.js 22.x. Install the locked dependencies and start the development server:

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

The public Sanity project and dataset have safe defaults in `sanity/env.ts`; set `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET` in `.env.local` to override them. Add the values from `.env.example` for any optional analytics, preview-token, write-token, or revalidation features you use. Never commit `.env` files.

The embedded Sanity Studio is available at `/studio`.

### Verification

```bash
npm ls --all
npx tsc --noEmit --incremental false
npm run lint
npm run build
```

`npm run build` statically renders published Sanity content and requires network access to Sanity. It does not require a Sanity write token. `npm run start` serves the production build locally.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize fonts.

### Links

- [Next.js](https://nextjs.org/docs)
- [Panda CSS](https://panda-css.com/)
- [Vercel](https://vercel.com/)
- [Sanity](https://www.sanity.io/)
- [Typescript](https://www.typescriptlang.org/)

### Deployment

This project is deployed on [Vercel](https://vercel.com/).
