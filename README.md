# Rishav Chaurasiya

[![Rishav Chaurasiya · Data science, machine learning and game development](dist/wall.webp)](https://rishav-chaurasiya.officialtips527.workers.dev/)

[Portfolio](https://rishav-chaurasiya.officialtips527.workers.dev/) · [24-second project reel](dist/work.mp4) · [Interactive lab](https://rishav-chaurasiya.officialtips527.workers.dev/#lab) · [Kaggle](https://www.kaggle.com/rishav84ya)

**Rishav OS** is a browser desktop with draggable windows, searchable project files, a local question-and-answer assistant, a game and shortcuts to Microsoft Excel and PowerPoint online. The assistant uses predefined answers. It reads the project and skill entries in [Classic view](https://rishav-chaurasiya.officialtips527.workers.dev/classic) and keeps questions in the browser.

My portfolio combines machine learning, data analysis and multiplayer games. The reel shows actual scores from the first match in my IPL dataset, an illustration of RIVA’s two-model routing and footage from Rift Rush V45. The soundtrack is optional. Use the speaker control to control it independently of the video.

## Run locally

Run `python -m http.server 8080 --directory dist` and open http://localhost:8080.

## Deploy with Cloudflare Workers

Connect this repository to the `rishav-chaurasiya` Worker, use the main branch and repository root, leave the build command empty and use `npx wrangler deploy` as the deploy command. The static assets directory is defined in wrangler.toml.

## Edit

Update dist/index.html, desktop.js and desktop.css for the desktop. Edit dist/classic.html for shared project content, style.css and cloud.js for the classic view, and dist/resume.html for the résumé. Space Grotesk is bundled under the SIL Open Font License in dist/OFL.txt.

[GitHub profile](https://github.com/rishav-84ya)
