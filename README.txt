MAGIC LEARNING ACADEMY — MULTISUBJECT EDITION

This package preserves the existing learning experience and introduces the first central-backend integration step.

PRESERVED LEARNING FEATURES
- Existing multiplication-table learning interface and table selector.
- Read-aloud / speech controls and word highlighting.
- Quiz, topic activities, student roster, stars, progress indicators and leaderboard.
- Class/subject hub and Excel lesson import/update workflow.
- Cloudinary student-photo upload configuration.
- Existing backup export/import tools.

SUBJECT AVAILABILITY
- Nursery–Class 8: Mathematics, Urdu, Kashmiri, English
- Classes 3–5: EVS
- Classes 6–8: Science and Social Science

SUPABASE FOUNDATION — IMPLEMENTED IN THIS BUILD
- The browser client uses the Magic Learning Academy Supabase project URL and its publishable key.
- Administrator login now uses Supabase Auth email/password rather than a password hash stored in localStorage.
- After login, the application checks public.profiles and permits the admin dashboard only when role = super_admin.
- Logout ends the Supabase Auth session.
- No service-role key or database secret is included in the browser files.

IMPORTANT: THIS IS NOT YET A COMPLETE CROSS-DEVICE RELEASE
- Student registration, student roster, game scores, learning progress, imported lesson content and app settings still use browser localStorage in the legacy application logic.
- Student custom ID/PIN authentication is not yet implemented. Do not advertise student cross-device accounts as ready.
- The current RLS policies must be extended for safe student-owned progress access before student data synchronization is enabled.
- Cloudinary uploads use the configured unsigned preset. Review child-photo consent and privacy controls before public deployment.
- The Supabase JS library is loaded from jsDelivr; initial load requires internet access.

NEXT IMPLEMENTATION PHASE
1. Add secure student account provisioning and student-specific authorization.
2. Add safe central synchronization for student profiles and progress, with conflict handling and offline recovery.
3. Move lessons and platform settings to Supabase so Excel updates appear on every device.
4. Add migration/import of existing local records without overwriting or duplicating them.
5. Test admin and student workflows on at least two devices before declaring cross-device readiness.

SECURITY
- Only the publishable key is present in supabase-config.js. Never add a Supabase secret/service_role key to frontend code.
- The Supabase project must retain RLS on all exposed tables.
- Use HTTPS hosting for production.


GENERAL SUBJECT LIST — FIRST IMPLEMENTATION UPDATE
- The student subject hub is labelled “General Subject List”; subjects are shown together for the selected class, not split into “Math” and “Other Subjects”.
- Mathematics, English, Urdu and Kashmiri are available from Nursery to Class 8; EVS is available in Classes 3–5; Science and Social Science are available in Classes 6–8.
- Kashmiri subject overview text uses the Perso-Arabic script.
- Imported lessons that include both a question and an answer now show an answer field and an interactive “Check answer” action. Correct answers are marked complete and the learning-check status is saved in this browser.
- Lessons without question/answer keys remain lesson content only until the administrator supplies a question and answer through the Excel uploader.

IMPORTANT IMPLEMENTATION LIMITS
- This update is a first functional step, not a complete SCERT/JKBOSE lesson library. Real grade-wise lessons, practice sets and verified answer keys still need to be authored/imported for every subject and class.
- Subject learning-check progress in this update is stored in localStorage on the current browser/device. It is NOT yet synchronized to Supabase or shared across devices.
- The existing Maths game, administrator authentication, password recovery, student records and backup workflows are preserved.
- This ZIP has not been published to GitHub Pages. Upload/commit the updated project files to the connected GitHub repository to make the change live.
