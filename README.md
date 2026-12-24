# Achintha Bandara — Developer Portfolio

Personal developer portfolio built with React and Vite to showcase my background, technical skills, academic and personal projects, experience, education, resume, and contact details.

## About

I'm **Achintha Bandara**, a Computing & Information Systems undergraduate at Sabaragamuwa University of Sri Lanka with a strong interest in **Software Engineering** and **Full-Stack Development**. I work across frontend and backend development, databases, REST APIs, and UI/UX design, and I am also interested in Mobile Development, AI/ML, and Cybersecurity.

## Live Demo

- **Deployed Portfolio:** [https://achinthabandara.github.io/](https://achinthabandara.github.io/)

## Features

- **Modern Bento Layout:** Clean, dark-first Bento card interface with subtle elevation and accent highlights.
- **Dark & Light Themes:** Built-in accessible theme toggle with theme tokens (`GlobalStyles.js` / `themes.js`) and `localStorage` persistence.
- **Interactive Background & Motion:** WebGL particle background (`ogl`), typewriter role intro, and smooth scroll-reveal transitions.
- **Structured Portfolio Sections:**
  - **Home:** Introduction, animated roles, GitHub profile card, social links, and direct CV access.
  - **About:** Concise personal overview and profile image.
  - **Skills:** Categorized technical skills across Languages & Databases, Frameworks & Technologies, and Tools & Platforms.
  - **Education & Experience:** Timeline views for academic history and project experience.
  - **Featured Projects:** Highlighted full-stack, capstone, and web/mobile projects with descriptions, tech tags, and repository links.
  - **Resume & Contact:** Direct PDF CV viewer/downloader paired with a compact **Let's Connect** card featuring clickable email, phone, and location details.
- **JSON-Driven Content:** Profile copy, projects, skills, resume, and contact data are managed in `public/profile/`.
- **Responsive Design:** Adapts cleanly across desktop, tablet, and mobile viewports.

## Tech Stack

- **Frontend:** React 18, Vite 8, JavaScript (ES Modules)
- **Styling & UI:** CSS3 (custom properties), Styled Components, Bootstrap 5, React-Bootstrap
- **Visuals & Utilities:** OGL (WebGL particles), React Awesome Reveal, Typewriter Effect, React Markdown, React Social Icons, React Router DOM
- **Testing & Code Quality:** Vitest, React Testing Library, JSDOM, ESLint (Airbnb configuration)
- **CI/CD:** GitHub Actions (`.github/workflows/deploy.yml`)

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended; v20 used in CI)
- [npm](https://www.npmjs.com/)
- [Git](https://git-scm.com/)

### Installation & Local Development

```bash
# Clone the repository
git clone https://github.com/Achinthabandara/achinthabandara.github.io.git

# Navigate into the project directory
cd achinthabandara.github.io

# Install dependencies
npm install

# Start the local development server (defaults to http://localhost:3000)
npm run dev
```

### Available Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Starts the Vite development server with hot module replacement |
| `npm run build` | Creates a production build in the `dist/` directory |
| `npm run preview` | Serves the production build locally for preview |
| `npm test` | Runs the unit test suite once using Vitest (`vitest run`) |
| `npm run lint` | Runs ESLint across `src/` |

## Project Structure

```text
.
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Pages build and deploy workflow
├── public/
│   ├── favicon.svg             # Site favicon
│   ├── manifest.json           # Web app manifest
│   ├── images/                 # Profile, GitHub, and skill icons
│   ├── profile/                # JSON data for each portfolio section
│   │   ├── about.json
│   │   ├── contact.json
│   │   ├── education.json
│   │   ├── experiences.json
│   │   ├── home.json
│   │   ├── navbar.json
│   │   ├── projects.json
│   │   ├── resume.json
│   │   ├── routes.json
│   │   ├── skills.json
│   │   └── social.json
│   └── resume/
│       └── Achintha_Bandara_CV.pdf
├── src/
│   ├── components/             # React components (Home, About, Skills, Education,
│   │   │                       # Experience, Projects, Resume, Contact, NavBar, etc.)
│   │   └── projects/
│   │       └── ProjectCard.jsx
│   ├── constants/
│   │   └── endpoints.js        # JSON profile endpoint paths
│   ├── css/                    # Section-specific stylesheets
│   ├── hooks/
│   │   └── useDarkMode.js      # Dark/light theme persistence hook
│   ├── theme/
│   │   ├── GlobalStyles.js     # CSS custom property design tokens
│   │   └── themes.js           # Light and dark theme definitions
│   ├── App.css                 # Shared layout, Bento grid, and navbar styles
│   ├── App.jsx                 # Root application and theme provider
│   ├── App.test.jsx            # Application smoke test
│   ├── AppContext.js           # Theme context
│   ├── MainApp.jsx             # Main single-page section layout
│   ├── index.css               # Base document and scroll styles
│   └── index.jsx               # React entry point
├── index.html                  # Vite HTML entry template
├── package.json                # Dependencies and npm scripts
├── vite.config.js              # Vite and Vitest configuration
├── .eslintrc.cjs               # ESLint configuration
├── LICENSE.md                  # MIT License
└── README.md
```

## Attribution & License

This portfolio was customized and extended from the original [Dev Portfolio](https://github.com/mayankagarwal09/dev-portfolio) template created by [Mayank Agarwal](https://github.com/mayankagarwal09).

This project is licensed under the **MIT License** — see [LICENSE.md](./LICENSE.md) for full license text and original copyright notice.
