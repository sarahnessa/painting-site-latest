# Sarah Nessa — Personal Artist Web App

A personal portfolio and studio showcase web application for San Francisco-based oil painter **Sarah Nessa**, built with React, TypeScript, Vite, and Tailwind CSS.

**Live Demo:** [https://sarahnessa.github.io/painting-site-latest/](https://sarahnessa.github.io/painting-site-latest/)

## Features

- **Studio Welcome Modal:** Interactive entry overlay welcoming visitors into the studio.
- **Artist Profile & Biography:** Introduces Sarah Nessa's creative process, north-facing San Francisco studio background, and glazing techniques.
- **Curated Art Series _(Future Release)_:** Currently disabled while the full body of work is being developed; planned to open for public viewing in a future update across three ongoing series:
  - _Nature × Spirit_
  - _Science × Art_
  - _Travel Gems_
- **Selected Works Strip:** Responsive studio collage highlighting featured paintings.
- **SEO & Open Graph Metadata:** Managed dynamically per view with `react-helmet-async`.
- **Inquiry & Contact Navigation:** Direct pathways for collectors and visitors to inquire about available works.

---

## Tech Stack

- **Framework:** React + TypeScript
- **Build Tool:** Vite (configured with conditional `base` path for GitHub Pages deployment)
- **Styling:** Tailwind CSS
- **SEO:** `react-helmet-async`
- **Linting & Formatting:** Oxlint, Prettier, and Husky pre-commit hooks
- **Testing:** Vitest (unit/component tests) & Playwright (cross-browser end-to-end tests)

---

## Getting Started

### Prerequisites

- **Node.js** (v18+ recommended)
- **npm**

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com
   cd painting-site-latest
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the local development server:
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:5173/`.

### Building for Production

To create a production build (configured with the `/painting-site-latest/` base path):

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

---

## Testing

This project uses **Vitest** for unit and component testing alongside **Playwright** for cross-browser end-to-end (E2E) testing.

### Unit & Component Tests (Vitest)

Run the Vitest test suite:

```bash
npx vitest
```

Run Vitest once in CI/headless mode:

```bash
npx vitest run
```

### Cross-Browser E2E Tests (Playwright)

Playwright tests live in the `./e2e` directory and execute across **Chromium**, **Firefox**, and **WebKit (Safari)** to verify the welcome modal, Helmet SEO titles, image loading, and interactive navigation.

- **First-time browser setup:**

  ```bash
  npx playwright install
  ```

- **Run all E2E tests (headless against dev server):**

  ```bash
  npx playwright test
  ```

- **Open Playwright Interactive UI Mode:**

  ```bash
  npx playwright test --ui
  ```

- **Run E2E tests against the production build (`/painting-site-latest/`):**

  ```bash
  TEST_PROD=true npx playwright test
  ```

- **View the HTML test report:**
  ```bash
  npx playwright show-report
  ```

---

## Project Structure

```text
painting-site-latest/
├── .husky/                 # Git hooks for code quality
├── e2e/                    # Playwright cross-browser end-to-end tests
├── public/                 # Static public assets
├── src/
│   ├── components/         # Reusable UI components (BlobShape, BlobIcon, etc.)
│   ├── images/             # Artist portrait and oil painting artwork assets
│   ├── pages/              # Page views (Home, series views, Contact)
│   ├── App.tsx             # Root application and view navigation
│   ├── main.tsx            # Entry point with HelmetProvider
│   └── index.css           # Tailwind CSS imports and global styles
├── playwright.config.ts    # Playwright configuration (dev & production preview)
├── vite.config.ts          # Vite configuration with conditional base path
└── package.json
```

---

## Author

**Sarah Nessa**

- Oil Painter & Frontend Developer
- **Portfolio:** [https://sarahnessa.github.io/painting-site-latest/](https://sarahnessa.github.io/painting-site-latest/)
- **GitHub:** [@sarahnessa](https://github.com)
