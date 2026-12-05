MAGIC LEARNING ACADEMY — UPDATED FRONTEND PACKAGE
=================================================

Authoritative website entry point
---------------------------------
- index.html is the active, repository-root frontend.
- supabase-config.js contains the public browser configuration only.
- reset-password.html is retained.
- The separate JS modules (main.js, ui.js, questions.js, student-auth.js,
  student-dashboard.js, progress-sync.js and admin-dashboard.js) are retained
  as reference files. The current index.html does not load those modules.

Security changes reflected in this package
-------------------------------------------
- The cloud lesson loader strips answer, correct_answer and correctAnswer
  properties from lesson question objects before rendering or retaining them
  in browser application state.
- Cloud quizzes display questions and options only. Quiz grading is performed
  by the server-side academy-students Edge Function.
- Correct answers must never be added back to public lessons.questions.

Connected Supabase backend (already deployed separately)
---------------------------------------------------------
Project ref: ghzjfuxhzcqijfpiwtck
Project name: Magic Learning Academy
Region: ap-northeast-1
Edge Function: academy-students
Verified deployed version: 19 (ACTIVE)

The live database has 53 lessons and 159 questions. The correct answers were
moved to private.lesson_answer_keys. Anonymous and authenticated users have
no access to that table or to the answer-key RPC functions; service_role only
has access. All 53 lesson answer keys were verified to align with the public
question arrays.

IMPORTANT: Do not deploy an older Edge Function source over the live version.
The old bundled version-7 source has been moved to
archive/edge-function-legacy/academy-students-v7-legacy.txt so it cannot be
mistaken for the deployable function entry point. The current live v19 source
is managed in the connected Supabase project.

Deployment to GitHub Pages
--------------------------
1. Extract this ZIP.
2. Open the repository for Magic Learning Academy.
3. Replace the repository-root index.html with this package's index.html.
4. Keep supabase-config.js and reset-password.html at repository root.
5. Keep the other website assets/files unless you intentionally retire them.
6. Commit and push the changes to the intended Magic Learning Academy
   repository. Do not deploy this package to JK_SMART_SCHOOLS_ERP.

Database files
--------------
- database/record_academy_quiz_v2.sql and database/student_admin_approval.sql
  are retained as historical deployment references. They are not required to
  be re-run on the already configured live project.
- The former database/academy_learning_hierarchy.sql was actually a complete
  legacy HTML page, not SQL. It is now preserved under archive/ with an .html
  extension. It is not a migration and must not be executed as SQL.

Validation performed
--------------------
- Inline JavaScript in index.html passed Node.js syntax checks.
- The cloud quiz interface does not read or display answer-key fields.
- No student records or quiz attempts were modified by preparing this package.

Remaining operational checks
----------------------------
- Deploy the updated root index.html to the correct GitHub Pages repository.
- Test student sign-in, lesson loading and one quiz using a disposable test
  student before routine production use.
- Enable Supabase Auth leaked-password protection in the Supabase dashboard;
  this package does not change that Auth setting.
