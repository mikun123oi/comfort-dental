# Toyin CashPoint — full-stack CMS starter

A responsive Next.js + Supabase platform with a separately deployable frontend and backend API. All editable site content (copy, services, fees, locations, FAQs, testimonials, announcements, posts, and cash availability) is read from Supabase through the standalone REST API. Supabase Realtime refreshes connected pages after CMS changes.

## Architecture
- `apps/web`: Next.js App Router frontend (no business-content API routes; it calls the separate backend).
- `apps/api`: standalone Express REST API with validation, authentication, admin authorization, uploads, search, enquiries and AI chat.
- `supabase/schema.sql`: tables, indexes, RLS, storage bucket, starter content.
- Frontend reads `GET /content/:collection`; admin writes use authenticated `POST`, `PATCH` and `DELETE` endpoints. Public enquiries and chatbot messages use dedicated API endpoints.
- Supabase Realtime publication is enabled for CMS tables and the public change-feed table.
- The API verifies Supabase access tokens and admin roles. Public operations use the anon key plus RLS; the service-role key is server-only and used only for trusted chatbot persistence/verification.
- Automation-ready: enquiries and chat are persisted; future Make.com scenarios can watch Supabase inserts or call secured webhook endpoints.

## Setup
1. Create a Supabase project.
2. In SQL Editor, run `supabase/schema.sql`.
3. Create an admin user in Supabase Authentication. Then set that user's role: `insert into public.profiles (id, role) values ('YOUR_AUTH_USER_UUID','admin') on conflict (id) do update set role='admin';`
4. Copy `apps/web/.env.example` to `apps/web/.env.local`; set Supabase URL + anon key and the API base URL.
5. From `apps/api`: `npm install`, copy `.env.example` to `.env`, configure it, then `npm run dev` (API on port 4000). From `apps/web`: `npm install`, copy `.env.example` to `.env.local`, then `npm run dev` (website on port 3000).
6. Sign in at `/admin/login`; manage content at `/admin`.
7. Select a CMS record in `/admin`, upload an AI-generated image in the record editor, and save the record to publish its image URL. The included hero image was AI-generated and is used as the home visual. See `IMAGE_BRIEF.md` for consistent prompts.

## Deployment
Deploy `apps/web` to Vercel (root directory `apps/web`) and `apps/api` to a Node host (Render, Railway, Fly.io, etc.). Configure `NEXT_PUBLIC_API_BASE_URL` to the deployed API origin and `FRONTEND_ORIGIN` to the deployed web origin. Supabase hosts database, auth, realtime and storage.

## Security & production checklist
- Keep the Supabase service-role key out of frontend environment variables. It belongs only in the backend host secret settings. Public API requests use the anon key and RLS; admin requests include the authenticated Supabase access token.
- Promote only trusted users to `admin` in `profiles`.
- Configure Supabase Auth redirect URLs for local and production domains.
- Set Storage bucket policies from the SQL file; only admins can upload/delete.
- Add CAPTCHA/rate limiting and email notification provider for public enquiry endpoint before high-traffic production.
- Add a Make.com webhook secret and server-side webhook route before sending data to automations. Never expose secret keys in browser code.
- The location is seeded as 7, Erinle Street, Lagos State; confirm the exact map pin/coordinates with the business before publishing.

## Dynamic content
Editable records live in Supabase. The API exposes allowlisted collections. Public pages do not contain seed service prices, FAQs, testimonial content or business availability in source code. Database triggers publish a public CMS change-feed event; Supabase Realtime invalidates/reloads the relevant content query, including when an item is deactivated. Static UI labels and route names are presentation, not CMS content.

## AI assistant and automations
- Set `OPENAI_API_KEY` and `OPENAI_MODEL` on the server deployment to enable the Responses API-powered chatbot. The key is server-only. The assistant uses current database FAQs/services/cash status as context and is instructed not to invent fees or request sensitive credentials.
- `SUPABASE_SERVICE_ROLE_KEY` is optional and server-only; it is used to save bot replies because public RLS allows only visitor messages. Never expose this key in client code or a `NEXT_PUBLIC_` variable.
- For Make.com: create a Supabase database-watch scenario on `enquiries` or `chat_conversations` inserts, or a secured server webhook. Keep Make API tokens and webhook secrets in server environment variables. This starter does not automatically send customer data to third parties.
- Current AI integration follows the OpenAI Responses API (not the retired Assistants API). See official docs: https://platform.openai.com/docs/api-reference/responses.
