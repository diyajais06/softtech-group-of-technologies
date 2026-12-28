# SOFTTECH GROUP OF TECHNOLOGIES — Full Source Project

## Folder contents
- `index.html` — approved V5 homepage preview (images embedded in the page)
- Other `.html` pages — services, founder, portfolio, contact, divisions, policies
- `css/` — stylesheets including responsive and admin styles
- `js/` — site scripts, Supabase client configuration, form handling and effects
- `assets/images/` — logo and founder image assets
- `admin.html`, `dashboard.html` — Founder CRM login and dashboard UI
- `supabase/functions/save-enquiry/index.ts` — Edge Function source starter for saving public enquiries
- `.env.example` — placeholders only; never put secret keys in frontend code

## Open in VS Code
1. Extract this ZIP.
2. Open the `SOFTECH-GROUP-OF-TECHNOLOGIES` folder in VS Code.
3. Install/enable the VS Code Live Server extension if needed.
4. Right-click `index.html` → Open with Live Server.

## Important homepage note
The approved V5 homepage is a self-contained HTML preview, so its visual CSS/JS and embedded images are inside `index.html`. The separate `css/` and `js/` folders support the other website pages and CRM screens.

## Supabase / backend
The production database and authentication are hosted in your existing Supabase project; they are not a local Node/Python server.
- Browser code uses only the Supabase publishable key in `js/supabase-config.js`.
- Never put `SUPABASE_SERVICE_ROLE_KEY` or `TURNSTILE_SECRET_KEY` in HTML/JS.
- The Edge Function starter expects server-side secrets `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `TURNSTILE_SECRET_KEY`, and optional `ALLOWED_ORIGIN`.
- It inserts into an `enquiries` table with `name,email,phone,interest,message,status`. Confirm this matches your existing table before deploying.
- Existing hosted Edge Function, Supabase Auth users, database records, RLS policies and secrets remain in Supabase; a ZIP cannot export those hosted records/secrets.
- Keep public signup disabled and keep Founder/Admin access protected by RLS.

## Before production
1. Confirm the Supabase table column names and RLS.
2. Confirm the Edge Function deployed in Supabase matches the live website.
3. Confirm Turnstile allowed hostnames and function CORS origin.
4. Test enquiry, WhatsApp handoff, Founder login and dashboard.
5. Deploy the folder to Netlify only after testing.

## Notes
WhatsApp opens a pre-filled message; the visitor still presses Send. The ZIP does not contain private passwords, Supabase service-role keys, Turnstile secret keys, or hosted database contents.
