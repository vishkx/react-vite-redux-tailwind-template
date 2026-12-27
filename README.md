# React + Vite + Redux + Tailwind template

[![build](https://github.com/vishkx/react-vite-redux-tailwind-template/actions/workflows/build.yml/badge.svg)](https://github.com/vishkx/react-vite-redux-tailwind-template/actions/workflows/build.yml)
[![npm](https://img.shields.io/npm/v/create-react-vite-redux-tailwind)](https://www.npmjs.com/package/create-react-vite-redux-tailwind)
[![License: MIT](https://img.shields.io/github/license/vishkx/react-vite-redux-tailwind-template)](LICENSE)

A React starter with routing, state, styling and components already wired together. It runs on [Bun](https://bun.com), so you don't need Node.js or npm.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/start-page-dark.png" />
  <img src=".github/assets/start-page-light.png" alt="The start page: a live request through the stack, with the logo and version of each tool below it" />
</picture>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/assets/lighthouse-dark.png" />
    <img src=".github/assets/lighthouse-light.png" width="480" alt="Lighthouse scores on desktop: performance 100, accessibility 100, best practices 100 and SEO 100" />
  </picture>
  <br />
  Lighthouse scores for the start page on desktop, measured locally in December 2026. On mobile, performance is 99 and the rest are 100.
</p>

## What's included

| Tool                                                                             | Used for                                              |
| -------------------------------------------------------------------------------- | ----------------------------------------------------- |
| [React 19](https://react.dev) and [React Router 8](https://reactrouter.com)      | User interface and pages                              |
| [Vite 8](https://vite.dev)                                                       | Dev server and production build, with gzipped output  |
| [Redux Toolkit](https://redux-toolkit.js.org)                                    | App state and async requests, with action logs in dev |
| [Tailwind CSS 4](https://tailwindcss.com) and [shadcn/ui](https://ui.shadcn.com) | Styling, components, and light and dark themes        |
| [Axios](https://axios-http.com) and [Sonner](https://sonner.emilkowal.ski)       | API requests and toast messages                       |
| ESLint and Prettier                                                              | Code checks and formatting                            |

## Get started

You need [Bun](https://bun.com/docs/installation) 1.4 or newer.

```bash
bun create react-vite-redux-tailwind my-app
cd my-app
bun install
bun run dev
```

Open http://localhost:5173 and edit `src/pages/Home.jsx`.

If you use npm, run `npm create react-vite-redux-tailwind my-app` instead of the first command.

## Scripts

| Command           | What it does                   |
| ----------------- | ------------------------------ |
| `bun run dev`     | Starts the dev server          |
| `bun run build`   | Builds the app into `dist`     |
| `bun run preview` | Serves the built app locally   |
| `bun run test`    | Runs the page tests            |
| `bun run lint`    | Checks the code with ESLint    |
| `bun run format`  | Formats the code with Prettier |

For staging, use `start:stag` and `build:stag`, which read `.env.staging`. `start:prod` and `build:prod` read `.env.production`.

To check your build with Lighthouse, run `bun run build` and `bun run preview`, then open Lighthouse in Chrome's DevTools.

## Project structure

```text
public/products.json   Demo data for the start page
test/              Page tests
src/
  components/      Theme provider and toggle
    ui/            shadcn/ui components, yours to edit
  lib/api.js       Axios client for your backend
  lib/utils.js     cn() helper for class names
  pages/           One file per page
  store/           Redux store
    slices/        One slice per feature
  assets/stack/    Logos on the start page
  App.jsx          Routes and providers
  index.css        Tailwind and theme colors
```

`@/` points to `src/`, so you can write `import { api } from "@/lib/api"`.

## Common tasks

**Add a shadcn/ui component**

```bash
bunx shadcn@latest add dialog
```

**Connect your backend.** Copy `.env.example` to `.env`, set `VITE_BACKEND_API_URL`, and make requests with `api` from `@/lib/api`. Don't put secrets there, because every `VITE_` variable ends up in the browser.

**Change the theme.** Pick one at [ui.shadcn.com/themes](https://ui.shadcn.com/themes) and paste its variables into `src/index.css`. Light and dark switching uses [next-themes](https://github.com/pacocoursey/next-themes).

## Credits

Logos on the start page come from [Devicon](https://devicon.dev) and [Simple Icons](https://simpleicons.org), and belong to their owners.

## License

[MIT](LICENSE)
