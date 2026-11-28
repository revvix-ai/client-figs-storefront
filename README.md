# FIGS.pk Storefront Prototype

A mobile-first ecommerce concept for FIGS.pk, built with Lovable. It demonstrates collection browsing, product details, a shopping bag, simulated Cash on Delivery checkout, and a fictional owner dashboard.

Product imagery and prices are samples. Checkout uses sample details and creates no orders or payments. WhatsApp enquiry links open an external chat with the product name in the draft message.

## Run locally

Use Node.js 24 LTS and npm. From the repository root, run:

```sh
npm ci
npm run dev
```

Open the URL Vite prints, usually `http://localhost:8080`. The demo requires no `.env` file, database, or API keys.

| Command            | Purpose                         |
| ------------------ | ------------------------------- |
| `npm test`         | Run the Vitest suite            |
| `npm run lint`     | Check code and formatting       |
| `npx tsc --noEmit` | Check TypeScript types          |
| `npm run build`    | Build client and server bundles |
| `npm run preview`  | Preview the local build         |

## Stack and project structure

React 19 and TypeScript power the storefront. TanStack Start handles server rendering, and TanStack Router maps files to routes. Vite builds the app, Nitro packages it for deployment, and Tailwind CSS 4, Radix UI, and Lucide provide styling, UI primitives, and icons. Zod validates collection URL parameters. Vitest runs the tests.

- [`src/routes/`](src/routes/) contains the homepage, collections, product details, bag, checkout, editorial pages, customer care, and owner preview. The [root route](src/routes/__root.tsx) mounts the shared storefront and bag provider. Vite regenerates `src/routeTree.gen.ts` from the route files.
- [`src/data/figs-products.ts`](src/data/figs-products.ts) defines the sample catalog. Images are imported from [`src/assets/`](src/assets/).
- [`src/lib/figs-store.tsx`](src/lib/figs-store.tsx) keeps the bag in React state and persists product slugs and quantities in browser `localStorage`. Checkout details stay in component memory and are never sent to a server. Owner preview edits also stay in component memory and leave the sample catalog intact.

## Why there is a server entry

[`src/server.ts`](src/server.ts) delegates incoming page requests to TanStack Start so the server can render the initial HTML. It catches rendering failures and returns an HTML error page. [`src/start.ts`](src/start.ts) configures request middleware, including CSRF protection for server functions. The storefront uses local sample data and has no order, payment, or inventory API.

## Vercel and Lovable

To verify the Vercel build locally, run:

```sh
NITRO_PRESET=vercel npm run build
```

Nitro generates static assets and a server function under `.vercel/output/`. On the deployed preview, open a product URL directly to verify server rendering and image loading. Then add a priced item to the bag and complete the simulated checkout with sample details on a phone-sized screen.

You can continue editing in the [Lovable project](https://lovable.dev/projects/d32ca3f6-79a2-4600-8b6f-059d463ae349). Commits pushed to the connected branch sync back to Lovable. Keep the branch buildable and avoid rewriting published history. See [`AGENTS.md`](AGENTS.md) for the project’s Lovable-managed files and workflows.
