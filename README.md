# MovieDB

A full-stack movie browsing and review app. The frontend is built with React 19 + TypeScript + Vite and connects to a Java Spring Boot backend.

![MovieDB Preview](docs/preview.png)

## Features

- Browse movies in a responsive poster grid
- Search movies by title (partial, case-insensitive) via `⌘K` command palette
- Filter by genre with one-click chip filters
- Movie detail pages with trailers, backdrops, and reviews
- Submit reviews
- Light / Dark mode toggle
- Keyboard shortcut: `⌘K` (or `Ctrl+K`) to open the search modal

## Tech Stack

**Frontend**
- [React 19](https://react.dev) + [TypeScript](https://www.typescriptlang.org)
- [Vite](https://vitejs.dev) — dev server & bundler
- [React Router v7](https://reactrouter.com) — client-side routing
- [HeroUI v3](https://heroui.com) — UI component library (Tailwind CSS v4 + React Aria)
- [Tailwind CSS v4](https://tailwindcss.com) — utility-first styling
- [Axios](https://axios-http.com) — HTTP client
- [react-hot-toast](https://react-hot-toast.com) — toast notifications

**Backend** — separate repo (Java Spring Boot)
- REST API at `http://localhost:8080/api/v1`
- MongoDB

## Getting Started

### Prerequisites

- Node.js 18+
- Java Spring Boot backend running on port `8080`

### Install & Run

```bash
npm install
npm run dev
```

App runs at `http://localhost:5173`.

### Available Scripts

```bash
npm run dev       # Start dev server with HMR
npm run build     # Type-check + production build
npm run lint      # ESLint
npm run preview   # Preview production build
```

## Project Structure

```
src/
├── components/       # Shared UI components
│   ├── ui/           # shadcn/ui base components
│   ├── Navbar.tsx
│   ├── MovieCard.tsx
│   ├── MovieDetailModal.tsx
│   ├── SearchModal.tsx   # ⌘K command palette
│   └── Toast.tsx
├── context/          # Theme provider
├── hooks/            # Custom hooks (useDebounce)
├── lib/
│   ├── api/          # API layer (axios calls)
│   ├── types/        # TypeScript interfaces
│   ├── axios.ts      # Axios instance (baseURL → backend)
│   └── utils.ts      # cn() utility
└── pages/            # Route-level components
    ├── Home.tsx
    └── MovieDetail.tsx
```

## API

The frontend talks to a Spring Boot backend. All requests go through the pre-configured axios instance in `src/lib/axios.ts`.

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/movies` | List all movies |
| `GET` | `/movies?title=&genre=` | Search & filter movies |
| `GET` | `/movies/:imdbId` | Get a single movie |
| `POST` | `/reviews` | Submit a review |

## Search & Filter

Open the command palette with `⌘K` (Mac) or `Ctrl+K` (Windows/Linux).

- **Title search** — partial, case-insensitive match powered by the backend
- **Genre filter** — chips are derived dynamically from the movie list
- Both filters can be combined

## Adding shadcn Components

```bash
npx shadcn@latest add <component>
```
