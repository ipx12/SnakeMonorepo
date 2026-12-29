# Testing, Health Checks & CI Strategy

This guide covers unit/integration testing, static React health checks, and GitHub Actions CI pipelines across **SnakeMonorepo**.

---

## 1. Test Runner & Execution
- **Runner**: **Vitest** for both `apps/web` and `apps/api`.
- **Monorepo Execution**: Run all workspace tests via `npm run test` (`turbo run test`) — 92 tests total (`25` in `apps/api`, `67` in `apps/web`).

---

## 2. Backend Testing (`apps/api`)
- **API Integration Testing**: **Supertest** with `@hono/node-server` in [`apps/api/src/__tests__/tasks.test.ts`](../../apps/api/src/__tests__/tasks.test.ts) covering CRUD, ownership isolation, `403 Forbidden` checks, and admin privileges without binding network ports.
- **Service Layer Unit Testing**: Direct database and business logic tests in [`apps/api/src/__tests__/services.test.ts`](../../apps/api/src/__tests__/services.test.ts).

---

## 3. Frontend Testing (`apps/web`)
- **Zod Schema Unit Testing**: Validation edge cases in [`apps/web/src/__tests__/schemas.test.ts`](../../apps/web/src/__tests__/schemas.test.ts).
- **UI & Component Integration Testing**: **React Testing Library** (`@testing-library/react`, `@testing-library/jest-dom`) with `jsdom`:
  - Navigation & Session: [`Navbar.test.tsx`](../../apps/web/src/__tests__/Navbar.test.tsx) (guest/user/admin views, sign-out cache invalidation).
  - Auth Forms: [`LoginForm.test.tsx`](../../apps/web/src/__tests__/LoginForm.test.tsx), [`RegisterForm.test.tsx`](../../apps/web/src/__tests__/RegisterForm.test.tsx) (validation, demo auto-fill, submission).
  - Dashboard: [`TaskList.test.tsx`](../../apps/web/src/__tests__/TaskList.test.tsx) (rendering, completion toggles, inline editing).
  - Toast Notifications: [`sonner.test.tsx`](../../apps/web/src/__tests__/sonner.test.tsx) (dark glassmorphism styling and notifications).
  - Page Route Hydration: [`pages.test.tsx`](../../apps/web/src/__tests__/pages.test.tsx) (SSR hydration and route access).
  - Admin UI: [`AdminUsersContainer.test.tsx`](../../apps/web/src/__tests__/AdminUsersContainer.test.tsx) (access controls, stats cards, rows, search, pagination).
- **Hook & Server State Testing**: `renderHook` tests for TanStack Query v5 hooks:
  - [`useTasks.test.tsx`](../../apps/web/src/__tests__/useTasks.test.tsx) (query invalidation, optimistic updates, yellow warning undo toast triggers, cache rollback).
  - [`useAdminUsers.test.tsx`](../../apps/web/src/__tests__/useAdminUsers.test.tsx) (`300ms` search debouncing, pagination transitions, metrics computation).

---

## 4. React Doctor (Static React Health Scan)
- **Command**: `npm --workspace=web run doctor` (`npx react-doctor@latest`) audits `apps/web` for bugs, performance, accessibility, and maintainability (target `100/100`, baseline `87+`).
- **Config**: [`apps/web/react-doctor.config.json`](../../apps/web/react-doctor.config.json) ignores verified false positives:
  - `react-doctor/query-stable-query-client`: Server Components intentionally create `new QueryClient()` per request.
  - `react-doctor/only-export-components`: Watermelon/shadcn UI primitives intentionally co-export helpers (`buttonVariants`, `toast`).
  - `react-doctor/no-unguarded-throwing-parse-call`: `new URL(INTERNAL_API_URL)` in `api-server.ts` should fail loudly on misconfiguration.
- **PR Check**: [`.github/workflows/react-doctor.yml`](../../.github/workflows/react-doctor.yml) runs `millionco/react-doctor@v2` (`directory: apps/web`) on PRs targeting `develop` that touch `apps/web/**` or `packages/types/**` (advisory `blocking: none`; fix findings before merging).

---

## 5. Continuous Integration (GitHub Actions)
- **Workflow**: [`.github/workflows/ci.yaml`](../../.github/workflows/ci.yaml) on `ubuntu-latest` with Node.js 22.
- **Triggers & Concurrency**: Runs on push/PR to `main` and `develop` with `cancel-in-progress: true`.
- **Jobs**:
  - `lint`: `npm run lint`
  - `typecheck`: `npm run check-types` (`tsc --noEmit` across `@snake/types`, `apps/api`, `apps/web`)
  - `test`: `npm run test`
