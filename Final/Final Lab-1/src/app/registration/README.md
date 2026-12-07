# AWT Lab Task 1 — AIUB Course Registration

This folder contains the `src/app/registration` route folder requested in the lab PDF.

## Install/use
1. Create a Next.js App Router project with TypeScript.
2. Copy this entire `registration` folder into `src/app/registration/`.
3. Run `npm run dev`.
4. Open `http://localhost:3000/registration`.

The implementation uses the exact student/course starter data and the required validation order:
duplicate → prerequisite → seat limit → credit limit.

The Register page keeps live course seats and registrations in React state. Refreshing the page resets the demo state because the lab specifies no database.

## Files
- `data.ts`: starter student and course data
- `layout.tsx`: shared navigation
- `page.tsx`: home
- `courses/page.tsx`: offered courses
- `courses/[code]/page.tsx`: course detail and 404
- `register/page.tsx`: client-side Take/Drop logic
- `registration.module.css`: styling
