# Developer manual (frontend/src)
- app/App.tsx: routes. New page: add a file under features/, then a route, then a link in components/Nav.tsx (footer links: Footer.tsx).
- services/api.ts: all data access. types/: shared types and categories.
- utils/pricing.ts: preview price. Change the fee here AND in the SQL trigger (new migration), and update the test.
- index.css and tailwind.config.js: colours and shared styles.
- Database changes: add database/migrations/002_name.sql; never edit an applied migration.

## Current architecture
React to Supabase (Auth, Postgres with row level security). Java (business logic) and Node (webhooks, jobs) are planned and not built.
