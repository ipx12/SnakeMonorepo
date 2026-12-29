# PRD: <Feature Name>

- **Author**: <Name / Agent>
- **Status**: Draft | In Review | Approved | Implemented
- **Target Scope**: `apps/web` | `apps/api` | `packages/types`

---

## 1. Problem & Goal
Briefly describe the user problem being solved and the measurable outcome.

## 2. User Stories & Requirements
- **As a** `<role>` (`Admin` | `User` | `Guest`), **I want** `<capability>`, **so that** `<benefit>`.

## 3. Functional & UX Acceptance Criteria
- [ ] Criterion 1
- [ ] Criterion 2
- [ ] Mobile-first responsive check passed (`320px`, `768px`, `1280px`)

## 4. Technical Impact
- **Shared Types (`@snake/types`)**: New/updated Zod schemas, query keys, or interfaces.
- **API (`apps/api`)**: Endpoints, RBAC permissions, migrations.
- **Web (`apps/web`)**: Routes, components, TanStack Query hooks.

## 5. Out of Scope
Explicitly list what is *not* included in this iteration.

## 6. Verification Plan
- Unit / integration tests to add or update (`npm run test`).
- Static & lint checks (`npm run lint`, `npm run check-types`, `npm --workspace=web run doctor`).
