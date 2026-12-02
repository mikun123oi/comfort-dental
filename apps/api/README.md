# Toyin CashPoint API

Standalone Express REST API. Configure `apps/api/.env` using `.env.example` and run `npm install && npm run dev`.

## REST endpoints

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | `/health` | Public | API health check |
| GET | `/content/:collection` | Public allowlist; admin can request `?admin=1` | Read CMS data |
| POST | `/content/:collection` | Admin bearer token | Create a CMS record |
| PATCH | `/content/:collection` | Admin bearer token | Update record; JSON body includes `id` |
| DELETE | `/content/:collection/:id` | Admin bearer token | Delete record |
| POST | `/enquiries` | Public, validated and rate-limited | Store customer enquiry |
| POST | `/chat` | Public, rate-limited | Store chat and optionally call OpenAI Responses API |
| GET | `/search?q=...` | Public, rate-limited | Search active services, FAQs and published posts |
| POST | `/upload` | Admin bearer token | Upload an image to Supabase Storage |

Admin requests must include `Authorization: Bearer <Supabase access_token>`. The API validates the token and checks `profiles.role='admin'`. It uses the anon key plus user's token for CMS writes, preserving Supabase RLS. The service-role key is only for trusted server-side chatbot persistence/verification.

## Automation events

Watch Supabase inserts on `enquiries` or `chat_conversations` in Make.com to notify the owner, add CRM rows, or create follow-up tasks. A production Make webhook should use a server-only secret, validate payloads, and avoid forwarding PINs, OTPs, passwords or unnecessary customer data. This project does not send customer information to Make by default.
