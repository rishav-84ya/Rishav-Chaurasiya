# Rishav Chaurasiya

[![Rishav Chaurasiya · Data science, machine learning and game development](dist/studio.webp)](https://rishav-chaurasiya.officialtips527.workers.dev/)

[Portfolio](https://rishav-chaurasiya.officialtips527.workers.dev/) · [24-second project reel](dist/work.mp4) · [Interactive lab](https://rishav-chaurasiya.officialtips527.workers.dev/#lab) · [Kaggle](https://www.kaggle.com/rishav84ya)

My portfolio combines machine learning, data analysis and multiplayer games. The reel shows actual scores from the first match in my IPL dataset, an illustration of RIVA’s two-model routing and footage from Rift Rush V45. The soundtrack is optional. Select **Sound on/off** to control it independently of the video.

## Run locally

Run `python -m http.server 8080 --directory dist` and open http://localhost:8080.

## Deploy with Cloudflare Workers

Connect this repository to the `rishav-chaurasiya` Worker, use the main branch and repository root, leave the build command empty and use `npx wrangler deploy` as the deploy command. The static assets directory is defined in wrangler.toml.

## Edit

Update dist/index.html for the 18-project directory and content, dist/style.css for layout, dist/cloud.js for motion and the game, and dist/resume.html for the résumé. Space Grotesk is bundled under the SIL Open Font License in dist/OFL.txt.

[GitHub profile](https://github.com/rishav-84ya)
