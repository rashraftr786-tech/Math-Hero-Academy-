MAGIC LEARNING ACADEMY — REDESIGN PHASE 1 + STUDENT ADMIN CONTROLS

Included:
- academy_delivery/index.html — updated frontend
- database/academy_learning_hierarchy.sql — learning areas, chapters and lesson hierarchy
- database/student_admin_approval.sql — student approval status migration
- database/record_academy_quiz_v2.sql — quiz recording RPC

Supabase project: ghzjfuxhzcqijfpiwtck
Edge Function: academy-students v18 (ACTIVE)

STUDENT ADMINISTRATION
The Super Administrator dashboard now supports:
- Add student accounts and issue Student ID + PIN.
- Choose whether a new account is approved immediately or left pending.
- Edit student name, guardian, class, school, address and optionally reset the PIN.
- Approve pending accounts or suspend approved accounts.
- Permanently delete student accounts.
- View each account's approval status in the student list.

Approval is enforced at Supabase Auth level: pending/suspended accounts are banned from signing in; approval lifts the ban. Existing student records were retained and marked approved by default. The Admin account is not modified.

INSTALLATION
1. Replace the repository-root index.html with academy_delivery/index.html.
2. Keep the existing supabase-config.js and reset-password.html files.
3. Commit and push to GitHub Pages.
4. Supabase database migration and Edge Function changes are already applied to the connected project.

VERIFICATION / LIMITATIONS
- Database approval column and index were applied.
- Edge Function academy-students v18 is ACTIVE.
- Frontend inline JavaScript syntax was checked with Node.
- No live browser end-to-end run was performed in this step. Please test add, edit, approve, suspend and delete using a disposable test student before production use.
- GitHub Pages has not been deployed by this package operation; upload/commit the updated index.html to publish the UI.


PHASE 2 UI CORRECTIONS
- Student Edit now changes Student Name only. Class, school, guardian details and PIN are left untouched by the Edit action.
- Replaced the always-visible row of navigation tabs with a three-line Menu and grouped submenus: Learning, Progress & Reports, and Administration. The header is no longer sticky, preventing it from covering the learning content while scrolling.
- The Learning Hub is the default landing view; Maths practice and Maths challenge are clearly optional tools under Learning.
- Learning areas with no published lesson records now show a clear notice that chapter explanations, activities and quizzes still need to be published, instead of appearing like functional lessons.

IMPORTANT CONTENT NOTE
This frontend can display full chapter lessons only when lesson content has actually been published to the Supabase lessons table. The learning-area titles are configuration records, not complete textbook lessons. This package does not invent textbook content. After publishing chapter-wise lesson records through the Admin importer, the content appears in the corresponding subject/domain.
