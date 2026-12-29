# Lin Htet Zaw — Portfolio

A responsive personal portfolio built with HTML, CSS, and vanilla JavaScript. It presents my profile, education, development journey, skills, projects, downloadable resume, and a contact form.

## Features

- Responsive desktop and mobile layouts
- Light and dark themes with system-theme detection and saved preferences
- Mobile navigation with keyboard and outside-click handling
- Animated typewriter, scroll reveals, project tabs, loading screen, and hover effects
- Reduced-motion support for animations
- Accessible status messages and form feedback
- Featured, daily-build, and coming-soon project galleries
- Downloadable resume
- Contact form powered by Web3Forms
- Automatically updated copyright year

## Technology

- HTML5
- CSS3
- Vanilla JavaScript
- Google Fonts
- Font Awesome
- Web3Forms

This is a static project with no build step, package installation, or framework required.

## Run locally

### Option 1: Open directly

Open `index.html` in a browser.

### Option 2: Use a local server

Run a local static server from the project directory. For example, with VS Code:

1. Install the Live Server extension.
2. Open the project folder.
3. Right-click `index.html`.
4. Select **Open with Live Server**.

You can also use any other static server, such as:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Project structure

```text
.
├── index.html
├── README.md
├── Resume.pdf
├── assets/
│   ├── css/
│   │   └── style.css
│   └── js/
│       ├── theme.js
│       └── features/
│           ├── contact-form.js
│           ├── copyright-year.js
│           ├── navigation.js
│           ├── page-loader.js
│           ├── project-tabs.js
│           ├── rubber-band-scroll.js
│           ├── scroll-reveal.js
│           ├── theme-toggle.js
│           └── typewriter.js
└── images/
    ├── me.png
    ├── blackme.png
    ├── 1.jpg
    ├── 2.jpg
    ├── 3.jpg
    ├── 4.jpg
    ├── 5.jpg
    ├── 6.jpg
    └── 7.png
```

## Customization

| What to change | File or location |
| --- | --- |
| Page text, links, profile details, and projects | `index.html` |
| Contact form recipient | `action` attribute in the contact form in `index.html` |
| Colors, spacing, typography, breakpoints, and animations | `assets/css/style.css` |
| Theme initialization | `assets/js/theme.js` |
| Individual interactive behavior | Matching file in `assets/js/features/` |
| Profile image or project images | `images/` and the corresponding paths in `index.html` |
| Resume | Replace `Resume.pdf` or update its link in `index.html` |
| Copyright starting year | `assets/js/features/copyright-year.js` |

When changing image filenames, update all matching references in `index.html` and `assets/js/features/theme-toggle.js`.

## Contact form

The contact form sends JSON to the Web3Forms endpoint configured in `index.html`. The submission behavior, loading state, success message, error handling, and email-app fallback are implemented in `assets/js/features/contact-form.js`.

The form requires an internet connection and uses a frontend-visible Web3Forms access key. Restrict that key to the portfolio domains in the Web3Forms dashboard and enable available spam-protection controls.

## Deployment

This project can be deployed to any static web host.

For GitHub Pages:

1. Push the project to a GitHub repository.
2. Open the repository **Settings**.
3. Go to **Pages**.
4. Select the branch and repository root as the deployment source.
5. Save the settings and open the generated Pages URL.

No build command is required. Google Fonts and Font Awesome are loaded from CDNs, so those resources require an internet connection.

## Maintenance notes

- Keep `index.html` and `assets/js/theme.js` synchronized when changing theme-related image or data attributes.
- Test mobile navigation and project tabs after editing their markup.
- Test the contact form after changing its endpoint or field names.
- Check the layout at common desktop, tablet, and mobile widths.
