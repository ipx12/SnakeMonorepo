<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

<!-- END:nextjs-agent-rules -->

# SnakeMonorepo AGENTS.md

Monorepo with Next.js 16 App Router (`apps/web`, `:3000`), Hono API (`apps/api`, `:3001`), and shared schemas/types (`packages/types`, `@snake/types`).

## Core Commands

- `npm run dev` — Start web & API dev servers
- `npm run lint` / `npm run check-types` / `npm run test` — Lint, typecheck, and run all 92 Vitest tests
- `npm --workspace=web run doctor` — Run React Doctor static health scan

## Universal Rules (Always Apply)

1. **Semantic Naming**: Use descriptive names (`taskList`, `isTasksLoading`, `errorMessage`). Never use single-letter or vague names (`u`, `q`, `e`, `i`, `data`, `res`, `items`, `val`).
2. **Strict Typing & JSDoc**: Zero `any` anywhere. Use Kysely `Selectable<T>` and `@snake/types` Zod-inferred types. Document services, hooks, API clients, and Zod schemas with JSDoc/TSDoc (`@param`, `@returns`, `@throws`).
3. **Mobile-First (320px+)**: Support `320px`+ viewports without horizontal overflow using standard Tailwind v4 breakpoints (`sm:`, `md:`, `lg:`, `xl:` — never `xs:`).
4. **Verify Before Finishing**: Run `npm run lint` and `npm run test` after changes. Keep [`docs/`](docs/README.md) in sync when routes, schemas, dependencies, or workflows change, and ask the user before adding new technologies to `AGENTS.md`.

## Documentation Routing Table

Before working in any area below, **read the linked doc first** instead of guessing conventions:

| Doc                                  | Read it when                                                                    |
| :----------------------------------- | :------------------------------------------------------------------------------ |
| docs/prd/README.md                   | You need to know what the product does, create a PRD, or check if a feature fits |
| docs/architecture/overview.md        | You touch monorepo structure, PPR, or Next.js/Hono layers                       |
| docs/architecture/database-schema.md | You add or modify Turso/SQLite tables, indices, Kysely queries, or migrations   |
| docs/architecture/rbac-security.md   | You touch Better Auth, UserRole, getServerSession(), or demo login              |
| docs/guides/ui-animation.md          | You change anything visual (Watermelon UI, Sonner, GSAP, 320px+, a11y)          |
| docs/guides/validation-guide.md      | You add or edit @snake/types Zod schemas, React Hook Form, or Hono validation   |
| docs/guides/state-management.md      | You write TanStack Query v5 hooks, SSR hydration, or query options              |
| docs/api/tasks-api.md                | You add or call /api/tasks endpoints                                            |
| docs/api/admin-api.md                | You add or call /api/admin/users endpoints                                      |
| docs/guides/testing-and-ci.md        | You write tests, run React Doctor, or edit GitHub CI                            |
| docs/guides/development-workflow.md  | You run Turborepo scripts or check local dev conventions                        |
| docs/guides/docker-deployment.md     | You edit Dockerfiles, docker-compose.yml, or INTERNAL_API_URL                   |
| docs/guides/cloudflare-deployment.md | You deploy to Cloudflare Workers, OpenNext, or Service Bindings                 |
