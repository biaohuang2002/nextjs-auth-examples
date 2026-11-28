This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Integrate Better Auth with Next.js
Better Auth can be easily integrated with Next.js. Before you start, make sure you have a Better Auth instance configured. If you haven't done that yet, check out the installation.

## Create Database Tables
PostgreSQL database
```bash
npx auth@latest generate
npx auth@latest migrate
```

## ERROR: account_not_linked
If you attempt to sign in using the email address of GitHub App or an OAuth App, the system will return an `account_not_linked` error, as the same email address cannot be linked. Please use a different github email address to sign in. 

## Redirect
```code
  revalidatePath(callbackURL);
  redirect(callbackURL)
```

## Unit Test
vitest

## E2E Test
playwright

## Github actions

## Docker Container
```bash
docker compose up --build
docker compose down
```