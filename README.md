# Parkway Christian Church - Website

Frontend application for Parkway Christian Church (Davie, FL), built as a React + TypeScript Single Page Application (SPA) and deployed on Firebase Hosting (`parkway-website-cb250`).

## Tech Stack

- **Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite 7](https://vite.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Routing**: [React Router v7](https://reactrouter.com/) (with route-level `React.lazy` code splitting)
- **Styling**: [Tailwind CSS v3](https://tailwindcss.com/) (Sky Blue `#0EA5E9` & `#111111` brand palette)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Hosting & CI/CD**: Firebase Hosting + GitHub Actions (`.github/workflows/firebase-deploy.yml`)

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```
2. **Configure environment variables**:
   Copy `.env.example` to `.env` and set your Google API keys:
   - `VITE_GOOGLE_CALENDAR_API_KEY`: Google Calendar API v3 key (used on `/events`, `/upcoming-events`, and `/youth`).
   - `VITE_GOOGLE_BLOGGER_API_KEY`: Google Blogger API v3 key (used on `/online`).
3. **Start the development server**:
   ```bash
   npm run dev
   ```

## Project Structure

```text
src/
├── assets/       # Bundled event category fallback images
├── components/   # Shared UI components (Navbar, Footer, Hero, GiveModal, etc.)
├── config/       # Calendar, Blogger, Giving, and Event Image configurations
├── data/         # Structured content (Leadership, Elders, Life Groups, Galleries, etc.)
├── pages/        # Route-level page components
├── services/     # Google Calendar API fetching and HTML/URL sanitization
├── utils/        # Google Calendar template link utilities
├── App.tsx       # Application router with lazy-loaded routes
└── main.tsx      # Entry point
```

## Build & Deployment

```bash
npm run lint
npm run build
npx firebase deploy --only hosting
```
