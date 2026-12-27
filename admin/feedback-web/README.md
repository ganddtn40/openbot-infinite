# Openbot Infinite feedback site

Static feedback page (`/`) plus one Vercel serverless function (`POST /api/feedback`) that stores reports in Supabase table `public.feedback`.

## Supabase

1. Create a Supabase project.
2. Open SQL Editor and run `supabase/schema.sql`.
3. Copy the project URL and the `service_role` key (Project Settings → API).

RLS stays enabled with no public policies. Only the service role key reads or writes the table.

## Vercel

```powershell
cd admin\feedback-web
vercel env add SUPABASE_URL production
vercel env add SUPABASE_SERVICE_ROLE_KEY production
vercel --prod
```

The default production URL is `https://openbot-infinite-feedback.vercel.app/`.

Query parameters accepted by the page: `kind=bug|idea`, `version`, `platform`, `os`.

## Admin update manager

Set the same two variables (`SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`) before starting `OpenbotInfiniteUpdateManager.exe`. The admin inbox then lists, triages and deletes the same rows.
