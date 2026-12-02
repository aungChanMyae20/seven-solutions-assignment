# Copilot instructions

## Build, test, and lint

- `npm run dev` starts the Vite development server.
- `npm run build` runs the TypeScript project build and creates the Vite production bundle.
- `npm run lint` runs ESLint.
- `npm run test:run` runs the full Vitest suite once; `npm run test` starts Vitest in watch mode.
- Run one test file with `npm run test:run -- src/__test__/users/users.api.test.ts` (replace the path with the test file to run).

## Architecture

This is a Vite single-page React app. `src/main.tsx` mounts `App` and loads Bootstrap; `src/App.tsx` composes Vercel Analytics, the main navigation, and the floating feedback form. `src/components/NavTabs.tsx` switches between the Todo Board and Users feature.

Features own their UI and logic under `src/features/`. The Todo Board is client-side state: `todo.hooks.ts` moves items between columns and schedules them to return after five seconds. The Users feature fetches from the external `/users` endpoint using `VITE_API_BASE_URL`, groups the response by department in `users.transform.ts`, and renders the result through shared components. The feedback widget submits and reads rows in the Supabase `feedback` table; its table and row-level security setup are in `setup-feedback-table.sql`.

## Repository conventions

- Keep feature-specific components, hooks, API calls, transformations, and types together in the corresponding feature folder. Reusable presentation components live in `src/components/`.
- Keep API access separate from data transformation: for example, `users.api.ts` fetches users while `users.transform.ts` derives department summaries.
- Test files live under `src/__test__/`, grouped by feature and named `*.test.ts` or `*.test.tsx`. Vitest uses the `jsdom` environment; tests cover Users API/transform behavior, feedback submission, and todo timer cleanup.
- Configure runtime values with Vite environment variables: `VITE_API_BASE_URL` for the Users API and `VITE_SUPABASE_URL` plus `VITE_SUPABASE_PUBLISHABLE_KEY` for Supabase. Do not put credentials in source files.
- TypeScript strict checking is enabled for the app project; keep Vite environment variable declarations in `vite-env.d.ts` aligned with runtime configuration.
- The feedback form's persistence depends on the Supabase table and policies from `setup-feedback-table.sql`; apply that SQL in the Supabase project when setting up the feedback feature. Anonymous reads are limited to display fields and must not expose email addresses.
