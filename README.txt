CAMPUSCONNECT | WEEK 4 — DEVELOPMENT OF THE BASIC FRONT-END
EMA3281 — Web Development with MERN Stack

PURPOSE
Extend the Week 3 Node.js and Express server into a responsive academic portal.
Pug supplies reusable server-rendered views; Bootstrap 5 supplies the responsive
layout. The site uses original monochrome artwork and sample records only.
No real student data, official logo, contact address or production login is used.

BEGINNER SETUP (WINDOWS / VS CODE)
1. Stop your Week 3 server using Ctrl+C. Keep a backup of the Week 3 folder.
2. Extract the ZIP to a separate location and open its CampusConnect folder
   in VS Code (File > Open Folder). Alternatively merge the new files into a
   BACKUP COPY of your Week 3 project, preserving Week 1/2 documentation.
   Replace server.js and package.json in that copy. Do not overwrite your
   original project. If you previously installed packages, npm install will
   synchronize the dependencies and lockfile for the updated package.json.
3. Terminal > New Terminal. Choose Command Prompt if PowerShell blocks npm.
4. Execute these commands from the CampusConnect directory:
       node -v
       npm -v
       npm install
       npm start
5. Open http://127.0.0.1:3000 in Chrome or Edge. Keep the terminal running.
6. Use navigation links to preview the supporting pages. Resize the browser
   or use developer tools' device toolbar to check mobile responsiveness.
7. Stop the server with Ctrl+C. If asked to terminate a batch job, enter Y.
8. Run npm test after npm install to verify pages and local assets.

For the first installation internet access to the npm registry is required.
Once installed, no CDN or external image service is needed. npm will generate
package-lock.json; retain that file and use npm ci for subsequent installations.
Use a current supported Node.js LTS version (Node 18+ is the package minimum).

LEARNING ORDER
A. Read server.js — view engine, static resources and basic preview handlers.
B. Read views/layout.pug — the reusable HTML structure.
C. Read views/partials/header.pug, navbar.pug and footer.pug.
D. Read views/home.pug — responsive grid, cards, list groups and buttons.
E. Read public/css/style.css — small project-specific styling overrides.
F. Modify a heading or add an announcement; save and refresh the browser.
   Restart the server after changes to server.js.
G. Open the remaining views, which reuse the common layout.

BOOTSTRAP GRID
Announcements/events: col-12 col-md-6.
Community tiles: col-12 col-sm-6 col-md-4 col-lg-2.
Footer: col-12 col-sm-6 col-lg-3.
The navbar collapses on smaller screens using the local Bootstrap bundle.

WEEK 4 SCOPE
The homepage is the primary exercise; supporting pages are sample templates.
Only ACT101 has a dedicated detail view; other events are deliberately marked
preview pending. Registration is a non-submitting form. The navigation uses
simple GET preview handlers; separate routes/controllers, dynamic data and
parameter-based selection will be implemented in Week 5. No MongoDB, REST APIs,
React or deployment is included in this Week 4 package.
The artwork is an original generic academic emblem and building illustration,
not a verified official university logo or campus photograph. The sample dates
and announcements are fictional classroom data.

TROUBLESHOOTING
Cannot find module: run npm install from the CampusConnect directory.
EADDRINUSE: stop the other server using port 3000 before starting this project.
Unstyled page: check npm install completed and the local Bootstrap files exist.
PowerShell npm policy restriction: switch the terminal profile to Command Prompt.

VERIFICATION STATUS
JavaScript syntax and file/link structure have been checked during preparation.
Full runtime verification requires installation of npm packages. The preparation
environment could not resolve registry.npmjs.org, so no live Express/Pug test or
browser screenshot is claimed. Run npm test locally after installing packages.
