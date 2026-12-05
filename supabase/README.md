# Magic Learning Academy — Supabase backend notes

Connected project: `ghzjfuxhzcqijfpiwtck`  
Region: `ap-northeast-1`  
Edge Function: `academy-students` — deployed version **19 (ACTIVE)**

The live project has a private answer-key implementation:
- Correct answers are stored in `private.lesson_answer_keys`.
- Public `lessons.questions` contains question text/options, not answer fields.
- `store_lesson_answer_key` and `get_lesson_answer_key` are executable only by
  `service_role`.
- The deployed Edge Function stores answer keys on lesson creation/update and
  grades submitted quizzes on the server.

Do not deploy the archived version-7 Edge Function source. It predates the
current backend operations and the private answer-key implementation. The
active version-19 function is managed in the connected Supabase project.

The browser publishable key in `supabase-config.js` is intended for client use.
Never place a Supabase secret key or service-role key in website files.

The root `index.html` is the active frontend. The other top-level JavaScript
files are retained reference modules and are not loaded by the current page.

The SQL files in `database/` are historical deployment references. The live
database has already received the relevant migrations; do not re-run them
without first checking the target project and current schema.
