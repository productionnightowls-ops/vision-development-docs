# Vision Development documentation site

A responsive, static documentation landing page. It can be deployed directly to Vercel without a build step.

## Customize before publishing

1. Replace every `https://YOUR-STORE.tebex.io` in `index.html` with your Tebex store URL.
2. Update the example setup and support copy with your products, server platform, and support contact.
3. Replace the year, logo mark, and colors if your brand uses different details.

## Deploy to Vercel

Import this folder as a project in Vercel and leave the framework preset as **Other**. Keep the build command empty and set the output directory to `.`. Vercel will serve `index.html` as the site entry point.

You can also connect this folder to a Git repository and import that repository in Vercel to enable automatic deployments.
