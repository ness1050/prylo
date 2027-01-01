# Pyrlo
## Run
cd frontend && npm install && npm run dev
## Test and build
npm test && npm run build
## Deploy
Settings > Pages > Source: GitHub Actions. Push to main.
## Supabase
Run database/migrations/001_init.sql, then 002_item_images.sql, once each. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY (public key only) in frontend/.env.local, and as GitHub Actions repository variables.
