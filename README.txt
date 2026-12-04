MAGIC LEARNING ACADEMY — CLOUD STUDENT + LESSON UPDATE

WHAT THIS UPDATE INCLUDES
- Student ID + PIN sign-in for cloud student accounts.
- Cross-device restore of the active student's saved game profile and preferences through Supabase student_progress.
- Automatic cloud save after app state changes.
- Private student profile photo upload to the existing private Supabase Storage bucket `student-photos`.
- Admin cloud student creation form wired to the `academy-students` Edge Function.
- Registered cloud student roster refresh and permanent delete action.
- Published lesson loading from Supabase for the selected grade and subject.
- Secure server-graded lesson quizzes; quiz attempts, lesson completion, points, student totals and cumulative/today/subject leaderboard scores are written by the backend transaction.
- Cloud leaderboard selectors: cumulative general, Today and subject-wise.
- Excel lesson imports publish to Supabase (requires Super Administrator sign-in).
- Grade validation is restricted to Nursery, LKG, UKG and Classes 1–8. Grade 11 is not an allowed grade or lesson target.

BACKEND STATUS
The connected Supabase project was updated directly:
- `academy-students` Edge Function: version 12, ACTIVE.
- Private `student-photos` bucket already existed; owner-folder and Super Administrator Storage policies have been added.
- `record_academy_quiz_v2` SQL function has been created. It records the quiz attempt, lesson progress, student totals and leaderboard rows in one database transaction. Execute permission is restricted to service_role.
- Student data remains protected by Row Level Security.
- No service-role or secret key is included in this frontend package.

INSTALL ON GITHUB PAGES
1. Extract this ZIP.
2. Replace the repository-root `index.html` with `academy_delivery/index.html`.
3. Keep your existing `supabase-config.js` in the repository root. It must define MAGIC_ACADEMY_CONFIG.url and MAGIC_ACADEMY_CONFIG.publishableKey. Do not add a service-role/secret key to the browser.
4. Keep your existing `reset-password.html` and other project assets.
5. Commit and push the replacement `index.html`; GitHub Pages will publish it after its build completes.

HOW TO TEST
1. Open the deployed site and sign in as the existing Super Administrator.
2. Create a test cloud student account. The page must show the generated Student ID and the PIN once; save them privately.
3. Sign out of admin, then sign in as that student using Student ID + PIN.
4. Open Subjects, choose the student's grade, open a published lesson and submit its quiz.
5. Verify the score appears in Cumulative General, Today and the relevant Subject-wise leaderboard.
6. Open the site on a second device/browser and sign in with the same Student ID + PIN. Verify the saved student profile/progress is restored.
7. Upload a profile photo while signed in; verify it appears after signing in on the second device.
8. Test student deletion from Super Administrator account only after confirming it is a disposable test account. Deletion permanently removes the student, photo, quiz attempts, progress and leaderboard rows. It does not delete the Super Administrator.

IMPORTANT LIMITATIONS / HONEST STATUS
- This is a functional cloud foundation and integration update, not a claim that every screen has been browser-tested against a live student account. The project owner must complete the live two-device test above after GitHub Pages deployment.
- The database currently contains 53 starter lesson records across the requested grades and subjects (Nursery–Class 8). These are starter records, not a complete textbook-by-textbook curriculum. More lessons, activities and carefully authored question banks must be added using the Excel importer and mapped to the current J&K SCERT / JKBOSE syllabus.
- Local classroom demo profiles are still local-only. Cloud Student ID accounts are the cross-device path.
- Existing Math game local stats are saved in the cloud snapshot when the signed-in learner uses the app; official quiz reward totals and leaderboard rows are updated by the trusted quiz backend.
- Do not clear browser data until any old local-only demo roster data has been exported if you need to keep it.
