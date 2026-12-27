# “…and now Yoga.” — Web Platform

Production-ready, mobile-first Next.js (App Router) platform for **“…and now Yoga.”** with a 100% reskinnable W3C Design Token layer, dual-surface UI (Liquid Glass + Flat UI), PostgreSQL/Drizzle schema, AES-256-GCM crypto-agility layer, DDoS rate limiting, and tokenized Stripe booking/webhook APIs.

## Quick Start
1. Copy `.env.example` to `.env.local` and populate your PostgreSQL, Redis, Turnstile, Stripe, and Crypto keys.
2. Install dependencies: `npm install`
3. Push/run migrations: `npm run db:generate && npm run db:migrate`
4. Start dev server: `npm run dev`