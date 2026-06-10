# ARENA TN · Padel.Tn

**Frontend web app** — Tunisia's premium padel network UI for discovering courts, booking slots, finding players, and managing reservations.

[![Frontend](https://img.shields.io/badge/Type-Frontend%20only-0ea5e9)]()
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

---

## Overview

ARENA TN is a **frontend-only** single-page application — there is **no backend, API server, or database** in this repository. It is a client-side padel platform prototype built with React and TypeScript, showcasing a polished booking and matchmaking flow for Tunisian padel venues: animated stadium hero, court browser, checkout, solo match discovery, and a reservations dashboard.

> **Frontend scope:** All pages, animations, and interactions run in the browser. Data comes from static mock files (`src/data/`) and in-memory Zustand state. Nothing is persisted to a server.

---

## Features

| Area | Highlights |
|------|------------|
| **Home** | Stadium-style hero, scroll-driven animations, featured courts, live stats |
| **Courts** | Browse 12 venues with indoor/outdoor filters, pricing, amenities, and availability |
| **Booking** | Calendar, time slots, duration picker, client details, payment method selection |
| **Find a Match** | Join open games, filter by skill level, slot tracker, create-game modal |
| **My Reservations** | View and cancel bookings (session state) |
| **Contact** | Venue contact form and location details (Tunis) |
| **UX & accessibility** | Custom cursor, floating dock nav, reduced-motion mode, compact layout, persisted preferences |

---

## Tech Stack

> **Stack type:** Frontend SPA (Single Page Application) — Vite dev server and static build output only.

| Layer | Tools |
|-------|--------|
| **Framework** | React 19, React Router 7 |
| **Language** | TypeScript |
| **Build** | Vite 8 |
| **Styling** | Tailwind CSS 4 |
| **Animation** | Framer Motion, GSAP, Lottie, canvas-confetti |
| **State** | Zustand (in-memory app state + `localStorage` for preferences) |
| **Utilities** | date-fns, @use-gesture/react |

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) **18+** (20 LTS recommended)
- npm (bundled with Node.js)

### Installation

```bash
git clone https://github.com/<your-username>/Padel.Tn.git
cd Padel.Tn
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Production build

```bash
npm run build
npm run preview
```

### Lint

```bash
npm run lint
```

---

## Project Structure

```
Padel.Tn/
├── public/                 # Static assets (favicon, icons)
├── src/
│   ├── components/         # UI, layout, booking, match, animation modules
│   ├── data/               # Mock courts & match data
│   ├── hooks/              # Custom React hooks
│   ├── pages/              # Route-level views
│   ├── store/              # Zustand stores
│   ├── styles/             # Global CSS & design tokens
│   ├── App.tsx             # Router & app shell
│   └── main.tsx            # Entry point
├── index.html
├── vite.config.ts
└── package.json
```

### Routes

| Path | Page |
|------|------|
| `/` | Home |
| `/courts` | Court listing |
| `/book/:courtId` | Booking flow |
| `/find-match` | Matchmaking |
| `/my-reservations` | User reservations |
| `/contact` | Contact |

---

## Data & State

| Data | Storage |
|------|---------|
| Courts & matches | `src/data/*.ts` (static mock) |
| Reservations & joined matches | Zustand in-memory (cleared on refresh) |
| UI preferences | `localStorage` via Zustand `persist` |

---

## Roadmap

- [ ] Backend API and persistent database
- [ ] User authentication
- [ ] Real-time court availability
- [ ] Payment integration
- [ ] Mobile app or PWA

---

## Contributing

Contributions are welcome. Please open an issue to discuss larger changes before submitting a pull request.

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/my-feature`)
3. Commit your changes (`git commit -m 'Add my feature'`)
4. Push to the branch (`git push origin feature/my-feature`)
5. Open a Pull Request

---

## License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

<p align="center">
  Built with passion for padel in Tunisia · <strong>ARENA<span style="color:#00e5ff">TN</span></strong>
</p>
