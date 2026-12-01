# Vision Development documentation site

A responsive, static documentation site with a searchable sidebar, a short product directory homepage, and separate product guides. It can be deployed directly to Vercel without a build step.

## Customize before publishing

1. The Tebex buttons already point to `https://visiondevelopment.tebex.io/`.
2. Product guides: `vision-loadingscreen.html`, `vision-resourcemanager.html`, `vision-rental.html`, and `illenium-appearance.html`.
3. `docs.js` builds the shared navigation and mobile menu for every page.
4. Replace the example support copy with your support contact and Discord link.
5. Replace `logonew.png` if you update the brand logo.

The script source folders are not part of this website repository. Only the documentation pages are published here.

## Deploy to Vercel

Import this folder as a project in Vercel and leave the framework preset as **Other**. Keep the build command empty and set the output directory to `.`. Vercel will serve `index.html` as the site entry point.

You can also connect this folder to a Git repository and import that repository in Vercel to enable automatic deployments.
