# The Eight Jewels

A free end of year reflection by Ants Cabraal. It's a static website: plain HTML, CSS and JavaScript, with no build step and no server code.

## What's in this folder

- `index.html`: the page
- `app.js`: the net, timers, menu and session pages
- `sessions.js`: all the session words, so edit this file to change prompts or timings
- `art/`: the drawings
- `The-Eight-Jewels-Workbook.pdf`: the printable workbook that the download buttons link to
- `.nojekyll`: tells GitHub Pages to serve the files exactly as they are

## Put it on GitHub Pages

1. Create a new repository on GitHub, for example `the-eight-jewels`.
2. Upload everything in this folder to the top level of the repository, including `.nojekyll`. Keep the `art` folder as a folder.
3. In the repository, go to **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, then pick the `main` branch and the `/ (root)` folder. Save.
4. After a minute or two, the site appears at `https://YOUR-USERNAME.github.io/the-eight-jewels/`.

## Use your own domain

1. In **Settings → Pages → Custom domain**, enter your address, for example `eightjewels.antscabraal.com`, and save. GitHub adds a `CNAME` file to the repository for you.
2. At your domain provider, add a DNS record:
   - For a subdomain such as `eightjewels.antscabraal.com`: a **CNAME** record named `eightjewels` that points to `YOUR-USERNAME.github.io`.
   - For a whole domain such as `eightjewels.com`: the **A** records listed in GitHub's guide to custom domains for GitHub Pages.
3. Once the domain has connected, tick **Enforce HTTPS**.

## Updating the workbook

Replace `The-Eight-Jewels-Workbook.pdf` with a new file of the same name. Every download button picks it up.

## Notes

- Fonts load from Google Fonts. The headline font is built into the page.
- Nothing anyone writes is stored or sent anywhere. The sessions happen on paper.
