# Supabase backend companion

The linked Magic Learning Academy Supabase project has already received the schema migrations, starter content and Edge Function deployment for this package.

- Edge Function: `academy-students`
- Source: `functions/academy-students/index.ts`
- Current deployed function version at package preparation: 7 (ACTIVE)
- Project uses a browser publishable key in `supabase-config.js`; server secret keys remain in Supabase-managed Edge Function environment variables.

The database currently contains 53 published starter lessons across 11 grade levels and the seven configured subjects. New lessons and quizzes are published from the Super Administrator dashboard.

This folder is included as a source backup/reference. Uploading files to GitHub Pages does not deploy SQL migrations or Edge Functions. Those backend components are already deployed in the connected Supabase project. If recreating the backend in a different Supabase project, recreate the schema, RLS policies, storage bucket, seed lessons and Edge Function separately; do not paste secret keys into the website.
