# RentOrBuyTool (Next.js + Supabase)

## Setup
1) Install deps:
   - npm install

2) Create Supabase project

3) Run SQL:
   - sql/schema.sql
   - sql/seed.sql

4) Create .env.local:
   NEXT_PUBLIC_SUPABASE_URL=...
   SUPABASE_SERVICE_ROLE_KEY=...

5) Start:
   - npm run dev
   - http://localhost:3000

## Notes
- Tool works with fallback values if city_metrics_monthly is empty.
- Add ingestion jobs later to populate city snapshots and mortgage rate anchors.
