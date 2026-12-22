# Server State Management (TanStack Query v5)

This guide defines how server state, SSR prefetching, and caching are implemented in `apps/web`.

---

## 1. Mandatory MCP Documentation Verification
When creating, refactoring, or troubleshooting any TanStack Query functionality (`hooks`, `queryOptions`, SSR hydration, persisters, devtools), **always query the `tanstack-query-docs` MCP server** (`search_query_documentation`, `fetch_query_documentation`, `search_query_code`) to ensure patterns align with the latest official TanStack v5 documentation and avoid breaking changes.

---

## 2. Architecture & Providers
- **Stack**: `@tanstack/react-query` v5 + `@tanstack/react-query-devtools`, wrapped in [`QueryProvider`](../../apps/web/src/lib/providers/query-provider.tsx) in the root layout with `staleTime: 60s`.
- **Singleton Factory Pattern**: Uses the official Next.js App Router `getQueryClient()` pattern with a `browserQueryClient` instance and `isServer` guard (avoiding `useState` so React `Suspense` initial render cycles do not destroy the cache).

---

## 3. Query Keys & Reusable Query Options
- **Query Key Factories**: Centralized in `@snake/types` (`taskKeys`, `adminUserKeys`) following hierarchical array conventions.
- **Reusable Query Options**: Centralized in [`apps/web/src/lib/query-options.ts`](../../apps/web/src/lib/query-options.ts) (`tasksQueryOptions`, `adminUsersQueryOptions`) using TanStack's `queryOptions` helper with `AbortSignal` propagation.

---

## 4. Custom Encapsulated Hooks
All server-state data access must be encapsulated in reusable hooks under `apps/web/src/hooks/`:
- [`useTasks`](../../apps/web/src/hooks/use-tasks.ts): Queries, mutations, and optimistic updates with rollback (`onMutate`, `onError`, `onSettled`).
- [`useAdminUsers`](../../apps/web/src/hooks/use-admin-users.ts): Paginated and debounced (`300ms`) user queries with `placeholderData: keepPreviousData`.

---

## 5. SSR Prefetching & Session Cache Isolation
- **SSR Prefetching**: Server Components (`app/page.tsx`, `app/admin/users/page.tsx`) prefetch using an isolated `new QueryClient()` per request (avoiding cross-request serialization bloat) via `await queryClient.query({ queryKey, queryFn }).catch(noop)` and `<HydrationBoundary state={dehydrate(queryClient)}>`.
- **Session Cache Isolation**: `queryClient.clear()` is invoked on logout in [`Navbar.tsx`](../../apps/web/src/components/Navbar.tsx) to prevent cross-session cache persistence.
