# مُتَوَفِّر | MUTAWAFIR — Sudan

**اعرف المتوفر قبل ما تتحرك.**  
Smart All-in-One Local Services Discovery Platform designed for Sudan.

## Features
- **Arabic RTL default** (`IBM Plex Sans Arabic`) + **English LTR** (`Inter`) toggle.
- **Smart Search & Filters** across services, businesses, cities, neighborhoods, ratings, distance, emergency care, and verified availability.
- **All 9 Service Categories**: Fuel & Energy, Healthcare, Restaurants & Food, Transportation, Financial Services, Essential Services, Professional Services, Education, Other Services.
- **Interactive OpenStreetMap (Leaflet)** with category pins, live availability indicator dots, distance calculation, and directions.
- **Live Availability & Trust System**: 5 verification statuses with automatic 12-hour staleness downgrade, confirmation count, verification source, and medical confirmation notices.
- **Offline-First & PWA Ready**: `manifest.json`, `sw.js`, low-data mode (`توفير البيانات`), and local caching.
- **Role Dashboards**: User Account, Favorites, Business Owner Dashboard, and Admin Control Panel.
- **Supabase Ready**: Complete PostgreSQL schema with Row Level Security policies in [`supabase/schema.sql`](supabase/schema.sql).

## Quick Deploy on Vercel (Free)
1. Import this repository at [vercel.com/new](https://vercel.com/new).
2. Click **Deploy** (zero configuration required — runs in Demo Mode out of the box!).
3. (Optional) Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in Environment Variables to connect a live Supabase backend.

## Install on Phone (PWA)
Open your deployed `https://` URL:
- **Android (Chrome):** Menu (`⋮`) → **Install app / Add to Home screen**.
- **iPhone (Safari):** Share → **Add to Home Screen**.

## Demo Data Notice
All businesses, phone numbers, and availability reports included in `src/data/seed.ts` are clearly labeled demonstration data.
