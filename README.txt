MAGIC LEARNING ACADEMY - MULTISUBJECT EDITION

The updated index.html is the main entry point. It is a cross-device responsive learning portal for Nursery to Class 8.

SUBJECT AVAILABILITY
- Nursery to Class 8: Mathematics, Urdu, Kashmiri, English
- Classes 3 to 5: EVS
- Classes 6 to 8: Science and Social Science

ADMIN CONTENT MANAGEMENT
1. Open the application and choose Admin.
2. Create the administrator password on first use.
3. Open the separate Admin dashboard.
4. Download the Excel template.
5. Fill one lesson per row. Required headers: Grade, Subject, Title, Content.
6. Optional headers: Example, Activity, Question, Answer.
7. Upload .xlsx, .xls or .csv and select Import / Update Excel Content.
8. A row with the same Grade + Subject + Title updates that lesson. Other existing lessons are preserved.

Use class values Nursery, LKG, UKG, 1st Primary, 2nd Primary, 3rd Primary, 4th Primary, 5th Primary, 6th, 7th, 8th.
Subject spelling should match: Mathematics, Urdu, Kashmiri, English, EVS, Science, Social Science.

IMPORTANT LIMITATIONS
- Excel parsing uses SheetJS from a CDN, so the first upload requires an internet connection.
- Admin password, settings, student records and imported lesson content are stored in this browser's local storage. The separate Admin screen is not secure server-side authentication.
- Cloudinary backs up student photos only; it does not synchronise lessons, student profiles or progress.
- Cross-device live synchronisation and secure multi-user roles require a backend database/authentication service such as Supabase. Do not publish this static version as a secure multi-school system.
- Never put a Cloudinary API secret or database service-role key in this HTML file.
