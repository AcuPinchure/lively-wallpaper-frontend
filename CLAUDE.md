# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- **Dev server:** `npm run dev` (Vite, serves at localhost:3000)
- **Build:** `npm run build` (runs `tsc -b && vite build`, outputs to `dist/`)
- **Lint:** `npm run lint` (ESLint with flat config)
- **Preview prod build:** `npm run preview`
- **Docker preview:** `docker compose up` (serves `dist/` via nginx on port 3030)

No test framework is configured.

## Path Alias

`@/` maps to `./src/` in both TypeScript (`tsconfig.json` paths) and Vite (`vite.config.ts` alias). Always use `@/` for imports within `src/`.

## Architecture

This is an Android live wallpaper frontend — an HTML page rendered by the Android Lively Wallpaper app as a dynamic wallpaper. It is a React 18 + TypeScript app using Vite, MUI 6, and Zustand for state.

### Data Flow

Game data (sprite dresses, backgrounds, locations, schedules) is loaded from `localStorage` at startup — not fetched from an API. The constants in `src/utils/constants.ts` re-export parsed localStorage JSON. Static image assets (sprites, backgrounds) are served from `lively.acupinchure.com`.

### Zustand Stores (`src/store/`)

- **useScenarioStore** — current dress, background, schedule, season, temperature; the NPC simulation state
- **useChatStore** — chat messages, expression state (facial animations), menu options
- **useLayoutStore** — UI config (status bar height, margins, action area height, parallax, debug mode)
- **useMapStore** — Leaflet map state for location markers

Stores are initialized from `localStorage.getItem("initStore")`.

### Layout Structure

The wallpaper UI is a vertical stack: `StatusBar` → `ParallaxArea` (contains sprite + background) → `ActionArea` (contains chat + options menu). Config overlays let the user adjust layout dimensions.

### NPC Background Scheduling (`src/utils/scheduler/`)

The app uses a need-based NPC algorithm to auto-select backgrounds. Backgrounds have attributes (hunger, energy, social, tokimeki, growth, relax) and are filtered by schedule, weather, sun position, and season. See README.md for the full decision algorithm.

### Config Handlers (`src/utils/configHandlers/`)

These generate the menu option arrays for the chat UI — dress selection, background selection, and UI settings. They return `ChatOption[]` arrays consumed by `useChatStore.setOptions()`.

## Language

UI text is in Traditional Chinese (zh-TW). Variable names and code are in English.
