# 7 Solutions Assignment

This project is a Vite + React application with Supabase integration and a feedback/todo system.

## Prerequisites

- Node.js 20.19+ (or 22.13+ / 24+)
- Supabase account (for backend)

## Setup

1. **Clone the repository:**
   ```sh
   git clone <your-repo-url>
   cd 7-solutions-assignment
   ```
2. **Install dependencies:**
   ```sh
   npm install
   ```
3. **Configure environment variables:**
   - Create a `.env.local` file in the project root.
   - Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` from your Supabase project.
   - Set `VITE_API_BASE_URL` to the base URL of a Users API that returns data matching `src/features/users/users.types.ts` (for example, `https://dummyjson.com`).
   - Supabase publishable keys are intended for client use; do not put secret or service-role keys in `VITE_` variables.
4. **Set up the feedback database:**
   - Run `setup-feedback-table.sql` in the Supabase SQL Editor. The feedback UI requires the `feedback` table and its access policies.

## Running the App

- **Start the development server:**
  ```sh
  npm run dev
  ```
- Open your browser at [http://localhost:5173](http://localhost:5173)

## Running Tests

- **Run all tests once:**
  ```sh
  npm run test:run
  ```
- **Run one test file:**
  ```sh
  npm run test:run -- src/__test__/users/users.api.test.ts
  ```

`npm run test` starts Vitest in watch mode. Use `npm run build` for a TypeScript check and production build, and `npm run lint` to run ESLint.

## Project Structure

- `src/` — Main source code
- `src/features/` — App features (feedback, todo, users)
- `src/components/` — Reusable UI components
- `src/utils/` — Utility functions (e.g., Supabase client)
- `src/__test__/` — Test files

## Feedback & Todo Features

- Feedback submissions and the public feedback list use Supabase.
- Todo items are held in client-side state and return to the main column after five seconds.
- The Users view fetches data from the configured Users API and groups it by department.

## License

MIT
