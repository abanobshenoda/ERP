# CLAUDE.md - BME ERP

## What this project is

Internal ERP for BME, a pharmaceutical company. Monorepo: apps/api (NestJS), apps/web (Next.js), packages/ui, packages/types. PostgreSQL + Prisma. Arabic-first UI with English support (RTL default).

## Non-negotiable rules

1. Never change a shared type, Prisma model, or a public API contract without telling me first and getting my OK.
2. Every endpoint must be protected by a permission, not only by login. Use @RequirePermissions.
3. Every write operation must write an audit log entry.
4. Money is Decimal(18,4) in the database and a string in JSON. Never use float.
5. All dates are stored in UTC and displayed in Africa/Cairo.
6. Every list endpoint supports pagination, filtering and sorting, and never returns everything.
7. Every mutation runs inside a database transaction when it touches more than one table.
8. No business logic inside controllers or React components. Services and hooks only.
9. No any in TypeScript. No console.log in committed code. No commented-out code.
10. Prisma migrations are generated, reviewed and committed. Never edit a migration by hand.

## Working agreement

- Before coding a module: give me a numbered plan (files, endpoints, screens, tests) and wait for my OK.
- Then implement one step at a time and tell me what to check after each step.
- After each step run: pnpm lint, pnpm typecheck, pnpm test. Fix before moving on.
- Keep the diff small and focused. One module per session.
- When something is ambiguous, ask me one clear question instead of guessing.
- At the end of a session, write a short summary: what was done, what is left, what I should test.

## Commands

pnpm dev, pnpm lint, pnpm typecheck, pnpm test, pnpm test:e2e, pnpm prisma migrate dev, pnpm prisma studio

## Structure of a backend module

src/modules/<name>/ with: <name>.module.ts, controller, service, dto/, entities or repository, tests.

## Structure of a frontend feature

app/(app)/<route>/ with page.tsx, components/, hooks/, api.ts, schema.ts.
