# Vallabh Pandav — Portfolio

Open **Preview.html** in Chrome, Edge, Firefox or Safari to see the finished portfolio right after unzipping it. It includes the images, fonts, styles and application code. No server or installation is needed for that copy.

## Edit your contact details first

Open **src/profile.js** in VS Code. In the `links` object, replace the four bracketed values, keeping the quotes.

| Field | Value to add |
| --- | --- |
| `github` | Your full GitHub profile URL |
| `linkedin` | Your full LinkedIn profile URL |
| `email` | Your email address, without the mailto prefix |
| `resume` | A public PDF URL, or `/resume.pdf` if you put the PDF at `public/resume.pdf` |

Until configured, the social icons show a contact preview with placeholders. Adding your email activates the email and copy buttons. The résumé button opens a printable summary until a PDF is supplied. Only include details you want people to see.

The optional `projectLinks` object in the same file controls the demo and repository links for each project. Set `kisan.demo` to the Digital Kisan Hub Vercel URL. The project details work with or without these links. Empty URLs hide the corresponding buttons.

## Run locally

Use Node.js 22.12 or newer with npm. In VS Code, open the extracted **vallabh-portfolio** folder that contains **package.json**. Open its terminal and run these commands.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Changes to source files appear in the browser. Press Ctrl+C to stop. On Windows, the Command Prompt terminal works if PowerShell restricts npm scripts.

## Build and preview

| Command | Result |
| --- | --- |
| `npm run build` | Creates the optimized website in `dist/` |
| `npm run preview` | Serves the last production build locally |
| `npm run snapshot` | Rebuilds the site and refreshes **Preview.html** |

The standalone preview is a snapshot. Run `npm run snapshot` after editing to update it. Linked websites and external PDFs still require internet access. A PDF at `/resume.pdf` works when the project is served by Vite or Vercel. Use a public PDF URL for a portable preview with a working PDF link.

## Deploy to Vercel

1. Confirm your public contact information, internship dates and project links.
2. Push the contents of this folder to a Git repository and import that repository into Vercel. Choose the directory with **package.json** as the project root.
3. Use the Vite preset, `npm run build` for the build and `dist` for the output. These settings are included in **vercel.json**. No backend, environment variables or API keys are needed.
4. Open the deployment URL on your phone and desktop. Check the email, PDF and project destinations before sending it to recruiters.

## Where to make changes

| File | Controls |
| --- | --- |
| `src/profile.js` | Links, internship, project data and target roles |
| `src/components/Hero.jsx` | Introduction, availability and skill shortcuts |
| `src/components/Background.jsx` | Skills, education and personal background |
| `src/components/Details.jsx` | Project walkthroughs, contact dialog and printable résumé |
| `src/styles/variables.css` | Colors, typography, spacing and layout variables |
| `src/components/*.module.css` | Styles scoped to individual components |
| `src/assets/` | Optimized WebP artwork. The covers illustrate the projects and are not screenshots. |
| `index.html` | Page title, description, social metadata and favicon |

The app uses React, Vite, CSS Modules, Framer Motion and Lucide React. The two social brand marks use inline SVG. Plus Jakarta Sans, Inter and JetBrains Mono are self-hosted Google Fonts bundled through Fontsource. Third-party license notices are in `public/third-party-notices.txt`.

The project deliberately omits installed packages and generated build files. The lockfile keeps installs reproducible. The standalone preview is excluded from Git and Vercel builds.
