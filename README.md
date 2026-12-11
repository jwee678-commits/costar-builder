# COSTAR Prompt Builder

A standalone, browser-based prompt builder using the COSTAR framework:

- Context
- Objective
- Style
- Tone
- Audience
- Response

## Features

- Six editable prompt fields
- Quick-start templates for professional emails, academic writing and social media
- Live prompt preview
- Structured and paragraph output formats
- Copy to clipboard
- Download prompt as a `.txt` file
- Reset form
- Responsive layout for desktop and mobile
- No backend, account, API key or build process required

## Run it on your computer

1. Download and unzip the project folder.
2. Open `index.html` in a modern web browser.
3. Start building prompts.

The Google Fonts import is optional. If you are offline, the site will use system fonts.

## Publish with GitHub Pages

1. Sign in to [GitHub](https://github.com/).
2. Create a new **public** repository, for example `costar-builder`.
3. Upload `index.html`, `style.css`, `script.js` and `README.md` to the repository's root folder.
4. Open the repository's **Settings**.
5. Select **Pages** in the left-hand menu.
6. Under **Build and deployment**, choose **Deploy from a branch**.
7. Select branch `main` and folder `/ (root)`, then save.
8. Wait for GitHub Pages to publish the site. The address will usually be:
   `https://YOUR-USERNAME.github.io/costar-builder/`

GitHub's official guide: https://docs.github.com/en/pages/quickstart

## Publish with Netlify

1. Visit [Netlify](https://www.netlify.com/).
2. Sign in and open the option to add or deploy a site.
3. Choose manual deployment / drag and drop.
4. Upload the unzipped `costar-builder` folder (the folder containing `index.html`).
5. Netlify will publish the site and provide a URL.

## Customisation

- Edit wording, labels and templates in `index.html` and `script.js`.
- Change colours, spacing and typography in `style.css`.
- Keep `index.html`, `style.css` and `script.js` together in the same folder.

## Notes

This project is a new implementation inspired by the general COSTAR prompt-building workflow. It is not affiliated with or an exact copy of the referenced website. It does not send user-entered content to a server; prompt generation happens in the browser.
