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

The CSS is organized into focused files and loaded in a deliberate order from
`assets/css/style.css`:

- `base.css` - reset, variables, typography, page loader, and shared base styles
- `layout.css` - navigation and shared layout components
- `sections.css` - portfolio sections and project components
- `responsive.css` - responsive layout rules
- `theme.css` - dark-theme overrides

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
├── _headers
├── assets/
│   ├── css/
│   │   ├── style.css
│   │   ├── base.css
│   │   ├── layout.css
│   │   ├── sections.css
│   │   ├── responsive.css
│   │   └── theme.css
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
    ├── lin.png
    ├── 1.webp
    ├── 2.webp
    ├── 3.webp
    ├── 4.webp
    ├── 5.webp
    ├── 6.webp
    └── 7.webp
```

## Customization

| What to change                                  | File or location                                                                                   |
| ----------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Page text, links, profile details, and projects | `index.html`                                                                                       |
| Contact form recipient or service               | Web3Forms configuration in `index.html` and fallback email in `assets/js/features/contact-form.js` |
| Global reset and loading styles                 | `assets/css/base.css`                                                                              |
| Navigation and shared layout                    | `assets/css/layout.css`                                                                            |
| Portfolio sections and components               | `assets/css/sections.css`                                                                          |
| Responsive breakpoints                          | `assets/css/responsive.css`                                                                        |
| Dark theme overrides                            | `assets/css/theme.css`                                                                             |
| CSS load order and imports                      | `assets/css/style.css`                                                                             |
| Theme initialization                            | `assets/js/theme.js`                                                                               |
| Individual interactive behavior                 | Matching file in `assets/js/features/`                                                             |
| Profile image or project images                 | `images/` and the corresponding paths in `index.html`                                              |
| Resume                                          | Replace `Resume.pdf` or update its link in `index.html`                                            |
| Copyright starting year                         | `assets/js/features/copyright-year.js`                                                             |

## Caching and asset optimization

The project images are stored as optimized WebP files. The original profile
image remains in PNG format. Project images are lazy loaded, while both images
are sized with explicit width and height attributes to reduce layout shift.

The repository includes:

- `_headers` for Netlify
- `.htaccess` for Apache-based hosts

These files configure long-lived caching for versioned local assets and
`no-cache` for `index.html`. GitHub Pages does not apply custom `_headers` or
`.htaccess` rules. When deploying to GitHub Pages, asset caching is controlled
by GitHub Pages/CDN defaults.

Local JavaScript and the resume URL use a `?v=20261231` cache-busting query.
The main stylesheet imports each split stylesheet with a `?v=20261231-3`
query after the latest stylesheet update.
Update these versions whenever the corresponding assets change. Local images
currently use fixed, optimized filenames; update their filenames or references
if replacing them with different content.

When changing image filenames, update all matching references in `index.html` and `assets/js/features/theme-toggle.js`.

## Contact form

The contact form uses Web3Forms and submits its fields as JSON to
`https://api.web3forms.com/submit`.

It includes:

- Full name
- Email address
- Phone number (optional)
- Subject (optional)
- Message

The form behavior is implemented in
`assets/js/features/contact-form.js` and provides:

- Required-field validation
- A disabled submit button and `Sending...` label while submitting
- A 15-second request timeout
- Success feedback and automatic form reset after delivery
- Error feedback if delivery fails
- An email-app fallback that opens a pre-filled draft when automatic delivery is unavailable
- Accessible status messages using `role="status"` and `aria-live="polite"`

The Web3Forms access key and endpoint are configured in `index.html`. The form
uses `from_name` for the contact email's source label and assigns a default
subject when the subject field is empty.

The Web3Forms access key is public frontend configuration and will be visible
to visitors. Restrict it to the portfolio's domains in the Web3Forms dashboard
and enable available spam protection, rate limiting, or reCAPTCHA options.
Do not put private API secrets or sensitive credentials in this static site.

To use a different recipient or Web3Forms account:

1. Generate or obtain a Web3Forms access key.
2. Replace the `access_key` value in `index.html`.
3. Update the direct email address and email fallback address in `index.html`
   and `assets/js/features/contact-form.js`.
4. Restrict the key to the portfolio domains in the Web3Forms dashboard.
5. Deploy the site and test the form using an allowed domain.
6. Enable available spam protection and test both successful and failed submissions.

The form requires an internet connection. Web3Forms access keys are frontend configuration and may be visible in the page source, so domain restrictions and spam controls should be used.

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
- Keep the CSS load order in `assets/css/style.css` unchanged unless responsive or theme behavior must intentionally be overridden.
- When changing a CSS file, update the matching `?v=` query in `style.css` and test light/dark themes and responsive layouts.
- Test mobile navigation and project tabs after editing their markup.
- Test the contact form after changing its endpoint or field names.
- Check the layout at common desktop, tablet, and mobile widths.
