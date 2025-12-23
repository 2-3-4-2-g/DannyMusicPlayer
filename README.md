# Music Player App

A centralized, lightweight music player that organizes and plays YouTube content.

## Features

- **Add Tracks:** Paste YouTube URLs to add them to your library.
- **Library:** View and manage your music collection.
- **Playback:** Play music using the embedded YouTube player.
- **Persistent:** Library is saved locally using IndexedDB.
- **Responsive UI:** Clean interface built with Tailwind CSS.

## Tech Stack

- **Frontend:** React, TypeScript, Vite
- **State Management:** Zustand
- **Database:** Dexie.js (IndexedDB)
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Player:** react-player

## Getting Started

1.  **Install Dependencies:**
    ```bash
    npm install
    ```

2.  **Run Development Server:**
    ```bash
    npm run dev
    ```

3.  **Build for Production:**
    ```bash
    npm run build
    ```

## Development

The project structure is organized as follows:

- `src/components`: UI components (Layout, Library, PlayerBar, etc.)
- `src/store`: Zustand state management store
- `src/db`: Dexie.js database configuration
- `src/lib`: Utility functions (YouTube API helpers)
- `src/types`: TypeScript definitions

## License

MIT
