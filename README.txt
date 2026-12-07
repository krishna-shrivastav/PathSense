PATHSENSE WEBSITE

A responsive, static website for the PathSense assistive mobility project.

FILES
- index.html           Main website structure and content
- styles.css           Responsive styling, transitions and SVG flow styling
- script.js            Mobile navigation, scroll reveals and interactive process explorer
- assets/              Provided PathSense logo, app screen and process reference

HOW TO RUN
1. Extract the ZIP file.
2. Open the pathsense-website folder.
3. Double-click index.html to view the website in a modern browser.

OPTIONAL LOCAL SERVER
If you have Python installed, open a terminal in this folder and run:
  python -m http.server 8000
Then visit:
  http://localhost:8000

CUSTOMIZATION
- Update the text in index.html.
- Change colors and layout in styles.css (CSS variables are at the top).
- Update the stage descriptions in script.js.
- Replace images in assets/ if you have updated project visuals. Keep the same filenames or update their paths in index.html.

NOTES
- This is a static front-end website; no backend or database is required.
- Google Fonts are loaded online. System fallback fonts will be used offline.
- The flow diagram is recreated as animated, responsive SVG and the stages can be selected in the Process Explorer.
