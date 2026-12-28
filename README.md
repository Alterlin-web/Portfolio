# Lin Htet Zaw — Portfolio

A responsive personal portfolio built with HTML, CSS, and vanilla JavaScript. It presents my profile, education, development journey, skills, projects, and a contact form.

## Run locally

This is a static website with no build step or package installation required. Open `index.html` in a browser, or run it with a local static server such as the VS Code Live Server extension.

## Project structure

```text
.
├── index.html             # Page content and portfolio data
├── assets/
│   ├── css/
│   │   └── style.css      # Layout, typography, responsive styles, and animations
│   └── js/
│       ├── main.js        # Navigation, tabs, loading, contact form, and page behavior
│       └── theme.js       # Applies the saved or system theme before styles load
├── Resume.pdf             # Downloadable CV
└── images/
    ├── me.png       # Profile photo
    ├── 1.jpg through 6.jpg
    └── 7.png
```

## Features

- Responsive navigation and layouts for desktop and mobile
- Standalone floating dark mode toggle with system-theme detection and a saved preference
- About section with social profile links and an automatically animated Open to Work badge with a text reveal and echo ring
- Echo-ring effects on the Download CV and Visit GitHub buttons when hovered or focused
- Education timeline, a personal development journey, a skills and learning section, and a tabbed project gallery
- Animations that respect reduced-motion preferences
- Responsive skeleton loading screen shown while the page and its assets load
- Contact form with submission status feedback
- Automatically updated copyright year

## Updating the portfolio

- Edit text, navigation links, social links, and project details in `index.html`.
- Add or move project cards between the Featured, Daily Builds, and Coming Soon tab panels in `index.html`.
- Replace files in `images/` to update the profile or project images. Keep the existing filenames, or update their paths in `index.html`.
- Replace `Resume.pdf` to update the downloadable CV, or change the download link in `index.html`.
- Adjust colors, spacing, typography, breakpoints, and animations in `assets/css/style.css`.
- Update navigation, project tabs, scroll reveals, contact form behavior, and the copyright year in `assets/js/main.js`.
- Change the copyright start year near the top of `assets/js/main.js`.
- To send contact messages to a different recipient, update the FormSubmit URL in the contact form's `action` attribute in `index.html`.

## Deployment

Deploy the project files to any static web host, such as GitHub Pages. Publish the repository root; no build command is needed. Font Awesome icons are loaded from a CDN, so an internet connection is needed for those icons.
