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
