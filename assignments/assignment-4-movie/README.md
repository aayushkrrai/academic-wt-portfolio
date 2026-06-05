# React Movie Search App

A React Single Page Application (SPA) designed to query movie databases using debouncing state logic.

## Key Features

1. **State Debouncing**: Features a custom React `useEffect` hook pattern that delays matching movie results by 500ms, avoiding query overload on keystrokes.
2. **Reactivity & Loaders**: Clean spinning loaders and text notifications show when state queues are settling.
3. **Structured Design**: Configured with component separations and modern dark-mode themes.

## How to Run locally

1. Open your console terminal and go to this folder:
   ```bash
   cd assignments/assignment-4-movie
   ```
2. Install npm modules:
   ```bash
   npm install
   ```
3. Boot up the Vite local development server:
   ```bash
   npm run dev
   ```
4. Access the web client in your browser (typically at **http://localhost:5173/**).
