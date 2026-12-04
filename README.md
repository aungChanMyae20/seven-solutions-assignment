# 7 Solutions — Frontend Developer Showcase

An interactive React application built to demonstrate practical front-end skills: stateful UI, data transformation, responsive layouts, testable logic, and a Supabase-backed feedback flow.

<p align="center">
  <img alt="React 19" src="https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white" />
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white" />
  <img alt="Vite 8" src="https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white" />
  <img alt="Vitest" src="https://img.shields.io/badge/Tests-Vitest-6E9F18?logo=vitest&logoColor=white" />
  <img alt="Supabase" src="https://img.shields.io/badge/Data-Supabase-3FCF8E?logo=supabase&logoColor=white" />
</p>

## Stack at a glance

- **UI:** React 19, TypeScript, React-Bootstrap, and Bootstrap 5
- **Build:** Vite 8
- **Testing:** Vitest, React Testing Library, and jsdom
- **Backend:** Supabase JS for feedback; a configurable HTTP API for users

## What’s inside

- **Todo Board** — move items between columns, return them manually, or let the five-second timer bring them back.
- **Users by Department** — fetch and validate user data, summarize it by department, and switch every card between formatted and raw views.
- **Feedback** — submit feedback and browse the live feedback list, backed by Supabase.
- **Polished interface** — responsive layouts, independently scrolling panels, floating GitHub and feedback controls, and Vercel Analytics.

## Get started

### Prerequisites

- Node.js **20.19+**, **22.13+**, or **24+**
- npm
- A Supabase project for the feedback feature

### 1. Clone and install

```bash
git clone https://github.com/aungChanMyae20/seven-solutions-assignment.git
cd seven-solutions-assignment
npm install
```

### 2. Configure environment variables

Create `.env.local` in the project root:

```dotenv
VITE_API_BASE_URL=https://dummyjson.com
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=your-supabase-publishable-key
```

`VITE_API_BASE_URL` is the Users API origin; the app appends `/users`. The example uses DummyJSON. The response must have a `users` array matching the fields in [`users.types.ts`](./src/features/users/users.types.ts).

Use a **publishable** Supabase key in this browser app. Never put a service-role or secret key in a `VITE_` variable. Keep your real local values out of commits.

### 3. Set up the feedback table

In the Supabase SQL Editor, run [`setup-feedback-table.sql`](./setup-feedback-table.sql). The script creates the `feedback` table, enables row-level security, configures anonymous insert/read policies, and adds the table to Realtime.

Anonymous visitors can submit feedback and read its display fields (`id`, `message`, `username`, and `created_at`). Email addresses are not exposed by the read grant.

### 4. Start the app

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Feature notes

### Todo Board: state and countdown

The board starts with items in **Main**. Selecting an item moves it to the matching **Fruits** or **Vegetables** column. Each move:

1. Removes the item from the Main array and appends it to its category.
2. Starts a `setTimeout` keyed by item ID in a ref.
3. Renders a CSS progress bar that animates from full width to zero over the same five seconds.

When the timer expires, the item returns to Main. Selecting it in a secondary column returns it immediately and clears its pending timer. The hook also clears any remaining timers when it unmounts, avoiding stale callbacks.

**Complexity:** a move/return filters and copies an array, so it takes **O(n)** time for `n` items; rendering the columns is also **O(n)**. Moving every item individually can therefore total **O(n²)** work, but the board’s current dataset is deliberately small. Timer registration and lookup are **O(1)** on average; unmount cleanup is **O(t)** for `t` pending timers.

Implementation: [`todo.hooks.ts`](./src/features/todo/todo.hooks.ts), [`TodoBoard.tsx`](./src/features/todo/TodoBoard.tsx), and [`TodoButton.tsx`](./src/components/TodoButton.tsx).

### Users: validation, transformation, and Big O

The Users feature fetches `${VITE_API_BASE_URL}/users`, validates the response shape at runtime, and then calls `groupByDepartment`. The transform makes one pass over the users to:

- Count male and female users per department.
- Count hair colors.
- Map user names to postal codes.
- Track each department’s minimum and maximum age as it goes.

A final pass over the departments formats the age ranges. With `n` users and `k` departments, the total time is **O(n + k)**, or **O(n)** because `k ≤ n`. There are no nested scans over the user list. Running age min/max values require **O(k)** extra aggregation space; the grouped result itself can require **O(n)** space because it retains address mappings.

The page has one shared **Format / Raw** control, so changing the view updates all department cards together.

Implementation: [`users.api.ts`](./src/features/users/users.api.ts), [`users.transform.ts`](./src/features/users/users.transform.ts), [`Users.tsx`](./src/features/users/Users.tsx), and [`UserCard.tsx`](./src/components/UserCard.tsx).

### Feedback: Supabase-backed

The floating feedback panel supports submission and a live list:

- Submissions insert `message`, `email`, and a masked display username into `public.feedback`.
- The list selects only `id`, `message`, and `username`, newest first.
- The list subscribes to Realtime inserts while it is open and refreshes when a new row arrives.
- The SQL setup enables RLS and limits anonymous access to the intended insert/read operations; email is not included in the public read grant.

The Supabase client is initialized in [`supabase.ts`](./src/utils/supabase.ts); API calls and UI state are separated into [`feedback.api.ts`](./src/features/feedback/feedback.api.ts) and [`feedback.hooks.ts`](./src/features/feedback/feedback.hooks.ts).

## Tests

The project uses **Vitest**, **React Testing Library**, and **jsdom**. Tests focus on behavior and edge cases:

| Area            | Coverage                                                                              |
| --------------- | ------------------------------------------------------------------------------------- |
| Todo hook       | Auto-return after five seconds; timer cleanup on unmount                              |
| Users API       | Successful fetch, HTTP failures, and malformed response rejection                     |
| Users transform | Department grouping, gender/hair counts, address mapping, age ranges, and empty input |
| Users UI        | The shared Format/Raw control updates every department card                           |
| Feedback form   | GitHub link, successful submission, failure state, and form reset/preservation        |
| Feedback hook   | Initial load, Realtime refresh, inactive state, error handling, and channel cleanup   |

Run the full suite once:

```bash
npm run test:run
```

Run a single test file:

```bash
npm run test:run -- src/__test__/users/users.transform.test.ts
```

## AI-assisted development

AI tools support the development workflow; they are **not part of the running application**.

- [`.github/copilot-instructions.md`](./.github/copilot-instructions.md) gives coding agents the project architecture, conventions, and build/test commands.
- [`.mcp.json`](./.mcp.json) configures the repository’s **Supabase** and **Playwright** MCP servers. With a Copilot-compatible IDE, agents can use the configured Supabase tools for authorized backend work and Playwright tools to verify browser flows.
- **Agents** can be used for bounded tasks such as implementation, test runs, or review. **Skills** provide task-specific guidance when available in the developer’s Copilot environment—for example, for Supabase/RLS changes or browser verification. Agent and skill definitions are not currently stored in this repository.

A practical workflow is to load the repository instructions, use the relevant agent or skill only when it helps, make a focused change, and verify it with targeted tests or browser checks. Review the resulting diff before accepting changes.

Keep application values in local environment files and never commit credentials. Authorize MCP integrations through the IDE’s supported sign-in flow, use least-privilege access, and never expose a Supabase service-role key to the browser or an AI prompt.

## Useful scripts

| Command            | Purpose                                  |
| ------------------ | ---------------------------------------- |
| `npm run dev`      | Start the Vite development server        |
| `npm run build`    | Type-check and create a production build |
| `npm run lint`     | Run ESLint                               |
| `npm run test:run` | Run the Vitest suite once                |
| `npm run test`     | Run Vitest in watch mode                 |
| `npm run preview`  | Preview the production build locally     |

## Project layout

```text
src/
├── components/       # Shared UI, including columns and user cards
├── features/
│   ├── feedback/     # Feedback UI, hooks, API, and types
│   ├── todo/         # Todo board, state, timers, and types
│   └── users/        # User API, validation, grouping, and UI
├── __test__/         # Tests organized by feature
└── utils/            # Shared clients, including Supabase
```
