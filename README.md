# SHOVE — Vertical Media Production

SHOVE is a responsive, frontend-only website for a vertical media production studio. The site introduces SHOVE's services, showcases replaceable visual studies, explains its production approach, and gives prospective clients a way to start an enquiry.

The visual direction uses the supplied SHOVE logo and a red, off-white, and charcoal palette. Portfolio tiles and cinematic frames are CSS-built demonstration placeholders. They are not presented as completed client projects.

## Tech stack

- React with JSX
- Vite for local development and production builds
- React Router DOM for page routing
- Plain CSS, organized by page and reusable component
- No backend, database, authentication, or server-side form handling

## Requirements

- Node.js and npm

## Run locally

Install dependencies:

```bash
npm install
```

Start the Vite development server:

```bash
npm run dev
```

Vite prints the local development URL in the terminal. Stop the server with `Ctrl+C`.

## Available commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server with hot reload. |
| `npm run build` | Create a production build in `dist/`. |
| `npm run preview` | Serve the production build locally for review. Run `npm run build` first. |

## Pages

| Route | Page | Contents |
| --- | --- | --- |
| `/` | Home | Brand introduction, selected work, services overview, production process, approach, FAQ, and enquiry CTA. |
| `/work` | Work | Category filters and a responsive grid of demonstration portfolio cards. |
| `/services` | Services | Detailed sections for promotional reels, UGC, event reels, and brand campaigns. |
| `/about` | About | SHOVE's positioning and its association with AURVEE. |
| `/contact` | Contact | Contact details and a validated project enquiry form. |

All routes are handled by the React application. When deploying, configure the hosting provider to serve `index.html` as the fallback for these paths so direct visits and refreshes work.

## Project structure

```text
public/
└── assets/
    └── shove.jpg                 # Original logo copy used by the site
src/
├── components/                   # Reusable UI and each component's CSS
│   ├── Button/
│   ├── CTASection/
│   ├── FAQ/
│   ├── Footer/
│   ├── Navbar/
│   ├── ProcessStep/
│   ├── SectionHeading/
│   ├── ServiceCard/
│   └── VideoCard/
├── data/                         # Editable service, portfolio, process, FAQ data
├── hooks/                        # Shared page metadata hook
├── pages/                        # One JSX and CSS file per route
│   ├── About/
│   ├── Contact/
│   ├── Home/
│   ├── Services/
│   └── Work/
├── styles/                       # Global reset, variables, and animations
├── App.jsx                       # Routes and shared page frame
└── main.jsx                      # React application mount
```

The root `shovelogo.jpg` is the supplied source asset. A copy is available at `public/assets/shove.jpg`, which is the path referenced by the navigation and footer.

## Updating site content

### Portfolio entries

Edit `src/data/portfolio.js`. Each item has an `id`, `title`, `category`, `note`, `tone`, and `shape`. Categories should match one of the labels in the `categories` array so the Work page filter can find them.

The current cards use CSS artwork in `src/components/VideoCard/VideoCard.jsx` and `VideoCard.css`. To feature real work, add approved thumbnail assets and update the card component/data to reference them. Add optional local video sources through the portfolio data if playback is implemented. Keep demonstration items clearly labeled until real project media is available.

### Services, process, and FAQs

- Edit `src/data/services.js` to update service copy. The same data drives the homepage service overview and the detailed Services page.
- Edit `src/data/process.js` to update the four steps shown on the homepage.
- Edit `src/data/faq.js` to change the homepage accordion questions and answers.

### Brand styling

- Shared colors and typography settings are in `src/styles/variables.css`.
- Reset and layout helpers are in `src/styles/global.css`.
- Reduced-motion handling and shared animations are in `src/styles/animations.css`.
- Page-specific styles live beside each page's JSX file. Component styles live beside their component.

## Contact form behavior

The contact form is frontend-only. It checks required fields and the email format, then opens a `mailto:` link addressed to `weareshove@gmail.com` with the enquiry details in the subject and body. The visitor's email application handles sending. The website does not store, submit, or transmit form data to a server.

The form tells visitors that submitting opens their email application. If no email application is configured on their device, they can email `weareshove@gmail.com` directly.

## Placeholder media and claims

The site currently uses CSS-generated visual studies rather than external stock images or unapproved client material. Replace those placeholders with SHOVE-owned or otherwise authorized media when available. Do not label placeholder studies as actual clients, campaigns, awards, testimonials, or completed projects.

## Accessibility and responsive behavior

- Navigation includes a mobile menu with an expanded state.
- Interactive controls use buttons or links, and FAQ buttons expose `aria-expanded`.
- The portfolio category controls expose their pressed state.
- A `prefers-reduced-motion` rule reduces animation for visitors who request it.
- Layouts adapt for narrow screens, including the navigation, service layouts, card grids, process steps, and enquiry form.

## SEO basics

The HTML shell includes a site description and Open Graph title/description. Route changes update the document title and description through `src/App.jsx`; page metadata support is also available in `src/hooks/usePageMeta.js`.

## Production build

Create the production bundle with:

```bash
npm run build
```

The generated static files are written to `dist/`. Preview the generated output locally with:

```bash
npm run preview
```

This project does not include a backend or deployment configuration. Hosting, domain setup, and server-side features are outside the current frontend scope.
