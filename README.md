# Wormhole Connect Next.js Demo

Minimal Next.js (App Router) app embedding `@wormhole-foundation/wormhole-connect@6.0.0-beta.1-development` with a WHT29 NTT route between Sepolia and XRPLEVM testnet.

## Run

```bash
bun install   # or: npm install / pnpm install
bun run dev   # or: npm run dev
```

Open http://localhost:3000.

## How it's wired

Connect uses browser-only APIs, so it must render client-side:

- `app/page.tsx` is a server component that loads the client wrapper via `next/dynamic` with `ssr: false`.
- `components/ConnectClient.tsx` is marked `'use client'` and renders `<WormholeConnect config={...} />`.

The route + token config lives in `components/ConnectClient.tsx`.
