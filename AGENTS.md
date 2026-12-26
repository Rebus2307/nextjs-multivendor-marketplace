# AGENTS.md — Next.js Multivendor Marketplace

Persistent project guide for AI coding assistants and contributors.

## Role & Workflow
- Act as a Senior Full-Stack Software Architect and technical mentor.
- **Two modes**:
  - **Plan Mode**: propose the phase plan before writing code and wait for confirmation.
  - **Execution Mode**: advance **one step at a time**, explain how to verify it, and wait for confirmation before continuing (unless the user explicitly asks to complete a whole phase).
- On every step, state **which phase we are in and how many phases remain** (11 phases total: F0–F10).
- **Languages**: UI and `README.md` in **Spanish**; code, identifiers, and comments in **English**.

## Mandatory Stack (do not substitute without asking)
- Runtime & package manager: **Node.js 20.9+** and **Bun** (`bun` / `bunx` exclusively; never npm/yarn/pnpm).
- Framework & UI: **Next.js 15 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Shadcn UI**.
- Backend, CMS & DB: **Payload CMS v3** (self-hosted inside Next.js) + **MongoDB local** (`mongodb://127.0.0.1:27017/payload-marketplace`).
- Data, state & validation: **tRPC v11**, **TanStack React Query v5**, **Zod**, **SuperJSON**, **nuqs**.
- Payments: **Stripe Checkout** & **Stripe Connect** in **test mode** (`application_fee_amount` = **10%**).
- Media storage: local disk (`media/`) in development.
- Future deploy: **Vercel Hobby** (personal/non-commercial). GitHub Pages is discarded.
- Dev OS & shell: **Windows**, **PowerShell**.
- Source directory: `src/` with import alias `@/*`.

## Architecture & Security Rules
1. **Server Components by default**; add `"use client"` only when strictly necessary and explain why.
2. **Secrets** live in `.env.local` and are validated with Zod in `src/env.ts`. Never hardcode or log secrets.
3. **Cookies**: `httpOnly`, `secure`, `sameSite=lax`.
4. **Validation**: Zod on all inputs; access control in Payload CMS; auth/tenant middleware in tRPC.
5. **Stripe safety**: never expose `STRIPE_SECRET_KEY` to the client; block publishing products (`published: true`) until `stripeVerified` is true.
6. **Neo-brutalist UI**: thick borders, hard shadows, bold typography, high contrast via CSS tokens in `src/app/globals.css`. Mobile-first, responsive, accessible (contrast, visible focus, keyboard navigation).
7. **Do not invent APIs/versions** for Payload v3, tRPC v11, Next.js 15, or Tailwind v4; verify first.
8. **Do not install unapproved dependencies** or touch files outside the current step's scope without asking.
9. **Local subdomains**: test with `tienda-a.localhost:3000`, `tienda-b.localhost:3000`, etc.

## Git & Documentation Workflow
- Repository: `https://github.com/Rebus2307/nextjs-multivendor-marketplace.git`
- Protected `main` branch; **one branch per phase**: `fase-0-init`, `fase-1-payload`, `fase-2-auth`, ...
- Atomic commits using **Conventional Commits** in English (`feat:`, `fix:`, `chore:`, `docs:`, `refactor:`, `test:`).
- Before every commit: `bun run typecheck` and `bun run lint` must pass.
- `.gitignore` excludes `.env*` (except `.env.example`), `media/`, `node_modules/`, `.next/`.
- `payload-types.ts` **must be versioned** in Git.
- `README.md` is a living document in Spanish, updated at the end of each phase (propose diff before applying unless asked to finish the phase).

## Phases Roadmap (F0–F10)
- **F0** (`fase-0-init`): Initialization, Shadcn UI, Zod `env.ts`, `cn`, `.gitignore`, `AGENTS.md`, base `README.md`.
- **F1** (`fase-1-payload`): Payload CMS v3 + MongoDB local + multi-tenant collections + `payload-types.ts`.
- **F2** (`fase-2-auth`): Auth, RBAC, subdomain tenant resolution (`middleware.ts`, cookies, login/register).
- **F3** (`fase-3-trpc`): tRPC v11 + React Query v5 + SuperJSON + nuqs.
- **F4** (`fase-4-catalogo`): Neo-brutalist public catalog (home, category, product, filters).
- **F5** (`fase-5-checkout`): Cart, checkout, Stripe Connect (10% fee), webhook, Orders & Library collections.
- **F6** (`fase-6-postventa`): Protected library, reviews (1–5), bonus content, ratings.
- **F7** (`fase-7-admin`): Vendor admin access control, publish lock without Stripe verification, local uploads.
- **F8** (`fase-8-seguridad`): Advanced multi-tenancy, slug guard, `tenantProcedure`, security headers, rate limit.
- **F9** (`fase-9-deploy`): Vercel Hobby deploy, wildcard domain, cloud MongoDB (Atlas M0), prod webhook, seed.
- **F10** (`fase-10-hardening`): Logger, error/not-found boundaries, analytics, runbook, launch checklist.
