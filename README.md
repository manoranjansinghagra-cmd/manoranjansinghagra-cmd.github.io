MANORANJAN SINGH — V50 PROJECT PORTFOLIO UPDATE
================================================

This release builds on V49 Super Premium Interactive Portfolio and adds the current
Fatehpur–Bhadla ±800 kV HVDC Transmission Line assignment in the main Projects
portfolio and Project Case Studies section.

CURRENT PROJECT
Fatehpur–Bhadla ±800 kV HVDC Transmission Line
Role: Deputy General Manager – Projects (Execution)
Employer: Karamtara Engineering Limited
Location: Gangapur City, Rajasthan
Project: Part of the Fatehpur–Bhadla project of Adani Energy Solutions Limited.
Current assignment: November 2026 – Present.

Updates:
- Added a highlighted current-project card to the main Projects section.
- Added a dedicated project case study with current role, execution focus and project association.
- Existing project filters include HVDC, so the new project can be found using the HVDC filter.
- Existing interactive Project Explorer, Execution Leadership Framework, portfolio navigator,
  career timeline, awards, contact details and Save Contact feature are retained.
- Resume remains available on request, not as a public download.

Note: The project description is limited to details provided by the user. It does not add
unconfirmed route length, package scope, tower quantities, schedule, progress or milestones.

DEPLOYMENT
1. Extract this ZIP.
2. Upload all files to public_html / configured site publish directory, replacing existing files.
3. Keep all images and the vCard file in the same directory as index.html.
4. Include hidden .htaccess and _headers files from your hosting setup if applicable.
5. Purge hosting/CDN cache once if enabled.
6. Verify the Projects and Project Case Studies sections on desktop and mobile.

Website: https://manoranjansingh.in
Email: msingh@manoranjansingh.in


## V51 Premium HVDC Upgrade
- Added a dedicated cinematic transmission-tower visual for the current Fatehpur–Bhadla ±800 kV HVDC assignment.
- Reused the visual in the current-project portfolio card and case-study panel.
- Added a slim reading-progress indicator and a floating back-to-top control.
- Refined the current-project image treatment, hover motion, focus visibility and mobile sizing.
- Existing project facts, awards, career timeline, contact links, project explorer and resume-on-request workflow are retained.
- The new transmission image is an illustrative portfolio visual, not a claim that it is a photograph from the actual work site.
- No unconfirmed route length, tower quantities, progress percentages or milestones have been added.

Upload all ZIP contents to the website's publish directory, replacing the existing files. Keep hidden hosting configuration files if your host uses them. Purge the hosting/CDN cache once after upload.


## V52 Premium Executive Experience
- Added a compact floating quick-action dock for Share Profile, Print Profile and Email Enquiry.
- Share uses the device's native share sheet where supported, with clipboard fallback on secure browsers.
- Added accessible confirmation feedback for share fallback and responsive dock layout for mobile.
- Added print-specific refinements so the quick-action dock and floating controls do not appear in printouts.
- Existing V51 project visuals, ±800 kV HVDC current-project case study, awards, career timeline, search, recruiter view and contact features are retained.
- The website does not add visitor tracking or collect visitor personal information.


## V53 Portfolio Admin Studio
- Open `admin.html` in your browser or visit `https://your-domain/admin.html` after upload.
- Add Project, Photo, Award, Career or General portfolio entries.
- Drafts are saved only in that browser's local storage.
- Use Export Updates JSON to download `site-updates.json`.
- Upload `site-updates.json` beside `index.html` to publish cards in the new Latest Portfolio Updates section.
- Back up the JSON before replacing it. Import JSON to restore a previous export.
- IMPORTANT: This is a static-site content preparation workspace, not a secure server-side CMS or authenticated private admin system. It contains no server authentication. Do not enter confidential information. Anyone who knows the admin URL can open the editor; published JSON is public.


## V54 Publishing Fix
- Improved the public updates loader with a fresh cache-busting request on every page load.
- The Updates section now explains whether the JSON file is missing, empty or unreadable.
- Added a direct verification step: open https://manoranjansingh.in/site-updates.json after upload and confirm the exported entries are visible.
- Upload the exported JSON file into exactly the same directory as index.html. Do not upload the empty starter JSON over the exported file.


## V55 – Website content cleanup and Excel-driven Project Dashboard
- Reduced repeated portfolio content by removing overlapping Recognition Wall, Recruiter Profile duplicate and Executive Value duplicate sections. The main Awards, Recruiter Quick View and Value/Leadership content remain.
- Added `project-dashboard.html`, a responsive executive dashboard for project progress, location status, workstreams, milestones, risks/issues and project snapshot.
- Added `Project_Status_Dashboard_Update_Template.xlsx` (provided separately) with Project Summary, Tower Progress, Milestones, Risks & Issues and Read Me sheets.
- Update the workbook in Excel, then upload the latest workbook through the dashboard's Excel file picker to refresh the dashboard view.
- For public viewers to see the latest data, the dashboard page must be served the latest workbook or the user must upload it in their browser. This static version reads an uploaded workbook locally and does not silently synchronize a locally edited Excel file to the server. Automatic server-side synchronization would require a backend/API and hosting credentials.
- SheetJS is loaded from jsDelivr; internet access is required for Excel parsing.
- The workbook contains illustrative sample rows only. Replace them with actual verified project data before sharing.


## V56 – Location-wise Daily & Weekly Project Monitoring
- Revised Excel workbook: `Project_Status_Dashboard_Location_Daily_Weekly.xlsx`.
- Sheets: Project Summary, Location Register, Daily Progress, Weekly Progress, Milestones, Risks & Issues and Read Me.
- Dashboard includes location filter, stage-wise Foundation/Erection/Stringing progress, recent daily log, weekly plan vs actual, milestones, risks and project snapshot.
- Upload the latest Excel workbook using the file picker on `project-dashboard.html` to refresh the dashboard in that browser.
- This static site does not automatically synchronize local Excel edits to the server. For shared/public viewing, upload the latest workbook to hosting and select it in the dashboard. Automatic server synchronization requires a secure backend/API.
- No actual tower locations, quantities or progress values have been assumed.


## Project status dashboard and manual admin console (V57)
- Open `project-dashboard.html` to view the current project activity status dated 02 December 2026.
- Open `project-admin.html` to manually edit quantities, executed quantities, activities and reporting date.
- The balance is calculated automatically as Contract Qty. minus Executed Qty.
- Click **Export project-status.json** in the Admin Console.
- Upload the exported `project-status.json` into the same hosting folder as `index.html`, replacing the existing file. Refresh the public dashboard to see the updated values.
- The admin console is a static-site editing tool. Drafts are stored in the current browser only; exported JSON must be uploaded manually. It is not a password-protected server CMS. Do not publish confidential project data.


## V58 – Activity-wise Project Dashboard
The public-facing project dashboard now displays only the activity-wise progress statement: contract quantity, executed quantity, balance quantity and progress percentage. Location, daily, weekly, milestone, risk and workbook panels have been removed from the dashboard view. Use `project-admin.html` to edit the activity values, export `project-status.json`, and upload that JSON file beside `project-dashboard.html` and `index.html` to publish updates.
