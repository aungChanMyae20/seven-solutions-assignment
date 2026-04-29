# 7 Solutions Assignment

This project is a Vite + React application with Supabase integration and a feedback/todo system.

## Prerequisites

- Node.js (v18 or newer recommended)
- npm (v9 or newer recommended)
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
3. **Configure Supabase:**
   - Copy your Supabase project URL and anon key.
   - Update `src/utils/supabase.ts` with your credentials.
4. **(Optional) Set up the database:**
   - Run the SQL in `setup-feedback-table.sql` on your Supabase project to create the feedback table.

## Running the App

- **Start the development server:**
  ```sh
  npm run dev
  ```
- Open your browser at [http://localhost:5173](http://localhost:5173)

## Running Tests

- **Run all tests:**
  ```sh
  npm run test
  ```
  or
  ```sh
  npx vitest run
  ```

## Project Structure

- `src/` — Main source code
- `src/features/` — App features (feedback, todo, users)
- `src/components/` — Reusable UI components
- `src/utils/` — Utility functions (e.g., Supabase client)
- `src/__test__/` — Test files

## Feedback & Todo Features

- Users can submit feedback and manage todo items.
- All data is stored in Supabase tables.

## License

MIT
