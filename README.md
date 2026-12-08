# FORGE Fitness — Website

A personal trainer website built with **Next.js 16** (App Router), **React 19** and **TypeScript**, styled with CSS Modules.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (also type-checks)
npm run lint
```

## Routes

| Route | Contents |
| --- | --- |
| `/` | Hero, **meet your trainer**, **merchandise**, **contact** (call, text, email, Instagram) |
| `/about` | The trainer's full profile: story, specialties, certifications and weekly classes |
| `/schedule` | Weekly **class schedule** with day tabs and a class-type filter |
| `/login` | **Account** page with Sign in / Create account tabs. `/login?tab=signup` opens the sign-up tab |

## Project structure

```
app/
  layout.tsx          Root layout: fonts, metadata, header, footer, toaster
  page.tsx            Home page (assembles the sections in components/home)
  about/page.tsx
  schedule/page.tsx
  login/page.tsx
  login/actions.ts    Server Actions for sign-in / sign-up (server-side validation)
  not-found.tsx
  globals.css         Design tokens + shared primitives (.btn, .card, .container…)
components/
  layout/             SiteHeader, SiteFooter, Logo, nav links
  home/               Hero, MeetTrainer, Merch, CtaBand
  schedule/           ScheduleBoard (client component)
  auth/               AuthPanel, Field, AuthPanelFromUrl
  cart/               CartButton, AddToCartButton
  ui/                 Tabs, SectionHeader, PageHero, TrainerPortrait, Toaster
lib/
  data.ts             ALL site content + types (trainer, products, classes)
  cart-store.ts       localStorage cart (useSyncExternalStore)
  toast-store.ts      global toast
```

**Content lives in [lib/data.ts](lib/data.ts).** Edit the trainer profile, products or classes there and the pages update. Later you can replace that file with a CMS or the booking system's API.

## Conventions

- **Server Components by default.** Only interactive pieces use `"use client"`: the header menu, cart, tabs, schedule filters and auth forms.
- **Cache Components is on** (`next.config.ts`). Anything that reads the request URL or browser-only state sits in a `<Suspense>` boundary or uses `useSyncExternalStore`, so every page still prerenders as static HTML.
- **Styling:** design tokens are CSS custom properties in `globals.css`. Each component has its own `*.module.css`.
- **Accessibility:** skip link, landmarks, one `h1` per page, ARIA tabs with arrow-key navigation, labelled fields with linked error messages, and `prefers-reduced-motion` support.
- **Fonts** are self-hosted through `next/font`.
- See [AGENTS.md](AGENTS.md). This Next.js version differs from older ones, so check `node_modules/next/dist/docs/` before relying on memory.

## Before launch (placeholders)

- [ ] **Branding:** the "FORGE" name, logo, `--color-accent`, fonts and `app/icon.svg`
- [ ] **Images:** replace the trainer portrait and merch emoji with real photos through `next/image`
- [ ] **Content:** trainer bio, certifications and stats, products and social links in `lib/data.ts`
- [ ] **Contact:** replace the placeholder email `john@example.com` in `lib/data.ts`, and add where John trains and his hours if wanted
- [ ] **Auth:** connect `app/login/actions.ts` to a provider (Auth.js, Clerk, Supabase…) and add a password reset flow
- [ ] **1:1 sessions:** make "Book a session" open a real booking or contact flow
- [ ] **Merch:** replace the localStorage cart with Shopify or Stripe and build a real cart and checkout
- [ ] **Schedule:** fetch classes from the booking system (Mindbody, Glofox, a custom API) and make "Book" work
- [ ] **SEO:** set `metadataBase` and add `sitemap.ts`, `robots.ts` and an Open Graph image once the domain is known
