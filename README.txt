MAGIC LEARNING ACADEMY — MULTI-SUBJECT CLOUD BUILD
==================================================

This package changes the student experience from the old Mathematics-only navigation to a single General Subject List. It includes the browser modules for student sign-in, learning, quiz submission, cloud progress, profile photos, leaderboards and administrator tools.

LIVE SUPABASE BACKEND
---------------------
The connected Supabase project has already been updated for this build:
- Secure student accounts using Student ID + PIN (Supabase Auth passwords; PINs are not stored in browser localStorage).
- Administrator-only student account creation and lesson publishing through the academy-students Edge Function.
- Student-owned progress records with row-level security.
- Server-graded quiz attempts; browser clients cannot write their own scores directly.
- Automatic stars, quiz totals and leaderboard aggregation after a quiz attempt.
- General cumulative leaderboard, today's leaderboard (Asia/Kolkata date) and subject-wise leaderboard.
- Private student photo storage in the student-photos bucket.
- Student progress and recent quiz history across devices.
- Super Administrator login and reset-password flow retained.

The Edge Function source is included at:
  supabase/functions/academy-students/index.ts
It is already deployed to the connected Supabase project. Do not expose a Supabase secret/service-role key in any browser file.

SUBJECTS AND CLASSES
--------------------
One unified General Subject List is used. Subject availability:
- Mathematics, English, Urdu and Kashmiri: Nursery through Class 8.
- EVS: Classes 3, 4 and 5.
- Science and Social Science: Classes 6, 7 and 8.

Language handling:
- Mathematics, EVS, Science and Social Science: English.
- English: English.
- Urdu: Urdu script.
- Kashmiri: Perso-Arabic script.

STARTER CONTENT
---------------
53 published starter lessons are already seeded in the connected Supabase database:
- 11 Mathematics, 11 English, 11 Urdu, 11 Kashmiri.
- 3 EVS, 3 Science and 3 Social Science.
- Each starter lesson includes a learning passage/activity and a 3-question quiz.

Important curriculum note: these are functional foundation lessons, not a complete chapter-by-chapter transcription or certified mapping of every current SCERT J&K / JKBOSE textbook. The administrator should review and extend them against the current class-wise textbook and academic calendar before formal classroom or examination use. The admin Lesson Publisher supports adding/updating class- and subject-specific lessons and quizzes.

DEPLOY TO GITHUB PAGES
----------------------
Upload/commit the contents of this folder to the root of the existing GitHub Pages repository. Keep the existing root structure. In particular, these files must sit beside index.html:
- academy.css
- student-auth.js
- progress-sync.js
- admin-dashboard.js
- student-dashboard.js
- supabase-config.js
- reset-password.html

Do not rename the new JavaScript files unless you also update their script tags in index.html. Keep supabase-config.js as the existing public browser configuration; it must contain only the project URL and publishable key. Never put a service-role or secret key in it.

FIRST-TIME ADMIN WORKFLOW
-------------------------
1. Open the deployed academy website.
2. Choose Admin and sign in with the existing Super Administrator email/password.
3. Use “Register a cloud student account”. Enter the student's name, class and a 6–12 digit numeric PIN. The system creates a unique Student ID.
4. Give the Student ID and PIN privately to the student/parent. The PIN is not displayed again after the creation result is closed.
5. Use “Student progress reports” to review registered students, stars, quiz totals and accuracy.
6. Use “Publish / update a lesson and quiz” to add further curriculum lessons. Quiz JSON must be an array of objects in this format:
   [{"question":"Question text","options":["Option A","Option B","Option C","Option D"],"answer":"Option B","explanation":"Why the answer is correct."}]
   The answer must exactly match one of the option strings.

STUDENT WORKFLOW
----------------
1. Open the academy website on any phone, tablet or computer with an internet connection.
2. Enter the Student ID and PIN on the sign-in screen.
3. Choose a subject from the General Subject List.
4. Read the lesson, complete the activity, mark it complete and take its quiz.
5. Open My Progress for subject-wise completion and quiz history.
6. Open Leaderboards for General, Today's or Subject-wise standings.
7. Use “Change photo” to upload a private profile photo that follows the account across devices.

CROSS-DEVICE BEHAVIOUR
----------------------
Student account identity, lesson content, lesson completion, quiz attempts, stars, leaderboards and uploaded profile-photo paths are cloud-backed. Students must sign in on each device. A device needs an internet connection to load or save cloud data. Do not use the legacy local roster as the source of truth for newly registered students.

SECURITY NOTES
--------------
- The browser uses only the Supabase publishable key.
- The Edge Function uses Supabase's server-side secret key from its managed environment; no secret is included in this ZIP.
- Student quiz scores are calculated and written server-side.
- Student progress rows are restricted to the owning authenticated student.
- Leaderboard access exposes display name, grade, avatar and score fields, not student account IDs or PINs.
- Student photos are stored in a private bucket under the student's authenticated user folder.
- Supabase security checks currently report no critical security findings. One warning remains: Supabase Auth's leaked-password protection is disabled. Enable it in Supabase Dashboard → Authentication → Password Security when convenient.

TESTING STATUS
--------------
Verified during preparation:
- Supabase migrations applied successfully.
- 53 published starter lessons cover all 11 class levels and the seven configured subjects.
- Quiz JSON validation found 0 malformed seeded quizzes.
- academy-students Edge Function is deployed and ACTIVE.
- New JavaScript modules and existing inline scripts pass Node syntax checks.
- Supabase security advisor reported no critical security findings.

Still required before real student rollout:
- Deploy these frontend files to GitHub Pages.
- Sign in with the Super Administrator account and create one test student.
- Test that student's ID/PIN login on a second device, finish a quiz, then confirm progress and all three leaderboards update.
- Test photo upload and signed photo display on the second device.
- Review starter lessons with a local teacher against the latest SCERT J&K / JKBOSE syllabus and add the remaining chapter-wise lessons.

Do not treat this package as fully classroom-validated curriculum until that review and live end-to-end test are complete.
