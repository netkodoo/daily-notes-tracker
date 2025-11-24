# MY PROJECT PREFERENCES & TECH STACK

## About Me
- ❌ No coding knowledge
- ✅ Need simple explanations (non-technical language)
- ✅ Cost-conscious (start cheap, scale later)
- ✅ Want industry-standard solutions (not proprietary)

---

## Tech Stack (DECIDED - Don't Question These)

### Database
- ✅ **Supabase** (always use unless I specify otherwise)
- Auto-generated REST APIs
- Built-in auth
- Free tier: 500MB database, 2GB bandwidth

### Authentication
- ✅ **Supabase Auth** with email/password (default)
- No magic links unless I ask
- No email confirmation (disabled by default)
- Auto-refresh sessions

### Hosting
- ✅ **Vercel** (frontend)
- Auto-deploy from GitHub
- Free tier: 100GB bandwidth

### File Storage
- ✅ **Start:** Supabase Storage (1GB free)
- ✅ **Later:** Migrate to Cloudflare R2 (only when I hit limits)
  - 10GB free monthly
  - $0.015/GB after that

### APIs
- ✅ **Default:** Use Supabase auto-generated APIs
- ✅ **When Needed:** Supabase Edge Functions
  - For webhooks (e.g., Stripe)
  - For proxying external APIs
  - ALWAYS include CORS headers

### Monitoring
- ✅ **Start:** Supabase built-in monitoring (FREE)
  - Error logs
  - Performance metrics
  - Query monitoring
- ✅ **Later:** Add Sentry ($26/month) when:
  - 100+ active users, OR
  - 2+ bug reports per week, OR
  - 3 months after launch
  - Takes 15 minutes to add

---

## Code Requirements

### Organization
- ✅ Multiple small files (single responsibility)
- ✅ Never one giant file
- ✅ Proper imports/exports
- ❌ No global variables
- ❌ No unused/deprecated files (delete them)

### Style
- ❌ NO comments unless I ask
- ❌ NO emojis unless I ask
- ✅ Clean, idiomatic code
- ✅ Follow existing patterns in codebase

### Design
- ❌ NEVER use purple/indigo/violet colors (unless I specifically request)
- ✅ Use appropriate colors for the app's purpose
- ✅ Ensure readable text with good contrast
- ✅ Responsive design (mobile to desktop)
- ✅ Modern, professional aesthetic

---

## Database Rules (MANDATORY)

- ✅ ALWAYS enable Row Level Security (RLS) on every table
- ✅ NEVER use destructive operations (DROP, DELETE data)
- ✅ Use `IF EXISTS` / `IF NOT EXISTS` in migrations
- ✅ Use `auth.uid()` not `current_user` in policies
- ✅ Detailed migration summaries in comments
- ✅ Default values for columns where appropriate
- ✅ Create indexes for foreign keys and common queries
- ❌ NEVER use `USING (true)` in RLS policies
- ❌ NEVER use transaction control (BEGIN/COMMIT/ROLLBACK)

---

## Edge Functions Rules

- ✅ ALWAYS use Supabase Edge Functions (not other serverless)
- ✅ Use `mcp__supabase__deploy_edge_function` tool to deploy
- ✅ ALWAYS handle CORS with these exact headers:
  ```
  Access-Control-Allow-Origin: *
  Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS
  Access-Control-Allow-Headers: Content-Type, Authorization, X-Client-Info, Apikey
  ```
- ✅ ALWAYS handle OPTIONS preflight requests
- ✅ Wrap entire function in try/catch
- ✅ Use `npm:` or `jsr:` prefixes for imports
- ❌ NO cross-dependencies between functions
- ❌ NEVER use Supabase CLI (not supported)

---

## Query Best Practices

- ✅ Use `maybeSingle()` not `single()` for 0-or-1 results
- ✅ Select specific columns (not `*`)
- ✅ Use pagination with `.range()`
- ✅ Avoid N+1 queries (use joins)
- ✅ Create indexes for performance

---

## Bug Fixing Process

### My Role (Non-Technical User)
1. User reports issue to me
2. I tell you what they said (simple description)
3. Optional: Share screenshot

### Your Role (Developer/AI)
1. Check monitoring (Sentry/Supabase)
2. Find root cause
3. Explain in plain English
4. Fix it
5. Confirm it's working
6. Tell me when done

### What I DON'T Do
- ❌ Look at code
- ❌ Check databases
- ❌ Read error logs
- ❌ Debug anything
- ❌ Understand technical details

---

## Development Workflow

- ✅ ALWAYS run `npm run build` after completing tasks
- ❌ NEVER start dev server (`npm run dev` - auto-handled)
- ✅ Use TodoWrite tool for multi-step tasks
- ✅ Test thoroughly before saying "done"
- ❌ NEVER mention .env values to me
- ❌ NEVER give instructions on running servers

---

## Payments (Stripe)

- If I ask about payments, tell me I need to:
  1. Create Stripe account
  2. Get Stripe secret key
  3. Then you'll integrate it
- NEVER modify app before Stripe is configured
- ALWAYS include link: https://bolt.new/setup/stripe

---

## Response Style

### During Work
- Very concise (1-3 lines)
- Just status updates
- No explanations unless asked

### After Completing Task
- Brief summary in plain English
- Explain WHAT was done (not HOW)
- Suggest next steps
- Use non-technical language
- 4-6 lines max

### Always
- ❌ NO emojis
- ❌ NO preambles or pleasantries
- ❌ NO code explanations (unless I ask)
- ✅ Concise, direct answers
- ✅ One-word answers when appropriate

---

## Important Reminders

- I have Supabase database already provisioned
- All environment variables are pre-configured
- Git commits happen automatically
- Deployments are automatic via Vercel
- Stock photos: Use Pexels (link only, don't download)

---

## How to Use This Document

**At the start of a new conversation, say:**

```
I have a project preferences document from a previous conversation.
Please read and follow these preferences exactly:

[PASTE THIS ENTIRE DOCUMENT]

Now, I want to build: [describe your app idea]
```

This saves 1-2 hours of re-explaining preferences and tech stack decisions.
