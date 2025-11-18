# Next.js Example

This example demonstrates how to use `@zaraz/react` in a Next.js application.

## Setup

1. Install dependencies:

```bash
npm install
# or
bun install
```

2. Run the development server:

```bash
npm run dev
# or
bun dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Features Demonstrated

- Basic event tracking with `useZaraz`
- E-commerce tracking with `useZarazEcommerce`
- Persistent variables with `set`
- Page view tracking
- Product tracking
- Checkout flow tracking

## Files

- `app/layout.tsx` - ZarazProvider setup
- `app/page.tsx` - Basic tracking examples
- `app/product/[id]/page.tsx` - Product tracking
- `app/checkout/page.tsx` - Checkout flow tracking
