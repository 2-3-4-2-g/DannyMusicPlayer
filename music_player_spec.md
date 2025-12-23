# Music Player App Specification (YouTube Source)

## 1. Product Requirements Document (PRD)

### 1.1 Problem Statement
Users want a centralized, lightweight way to organize and play their favorite music found on YouTube without the clutter of the main YouTube interface or the need to mix it with video recommendations. They need a player that feels like a traditional music app but sources content exclusively from user-provided YouTube URLs.

### 1.2 Product Vision
A fast, lightweight player that organizes and plays user-provided YouTube content. It extracts metadata from YouTube, supports queues and playlists, and provides a clean “now playing” experience. All playback uses official YouTube Player APIs and complies with YouTube Terms of Service; no downloading or audio extraction is performed.

### 1.3 Platforms
-   **Web (PWA):** Primary access point, accessible via browser and installable.
-   **Desktop:** Electron wrapper embedding the web app for Windows/macOS.
-   **Mobile (Android/iOS):** Native wrappers or PWA usage, respecting platform constraints for background playback.

### 1.4 Core Features (MVP → v1)

#### Ingestion
-   **URL Input:** Users paste YouTube video URLs.
-   **Validation:** Regex validation to ensure valid YouTube links.
-   **Metadata Fetching:** Extract title, channel name, duration, and thumbnails using YouTube Data API or oEmbed.
-   **Deduplication:** Prevent adding the same video ID multiple times.

#### Playback
-   **Embedded Player:** Use the YouTube IFrame Player API.
-   **Controls:** Play, Pause, Seek, Previous, Next, Volume (where allowed).
-   **Visuals:** Display video in a designated area (required by TOS), option to toggle "audio mode" style UI (hiding video visually but keeping it rendered).

#### Library & Organization
-   **Items List:** View all added tracks with metadata.
-   **Search:** Filter local library by title or channel.
-   **Playlists:** Create, edit, and delete manual playlists.
-   **Queue Management:** Add to queue, reorder, remove items.

#### Compliance
-   **No Downloads:** Stream only.
-   **Attribution:** Display YouTube branding as required.
-   **Restrictions:** Gracefully handle age-restricted or geo-blocked content.

#### Settings
-   **Theme:** Light/Dark mode.
-   **Data Management:** Clear library, export/import JSON (backup).

### 1.5 Non-functional Requirements
-   **Performance:** URL paste to metadata visible < 1 second.
-   **Privacy:** No user tracking; all data stored locally (IndexedDB/LocalStorage).
-   **Reliability:** Handle network errors and deleted videos gracefully.

---

## 2. Technical Specification

### 2.1 Architecture

#### High-Level Diagram
```mermaid
graph TD
    User[User] -->|Pastes URL| UI[React UI]
    UI -->|Parses ID| Ingestion[Ingestion Service]
    Ingestion -->|Fetches Meta| YT_API[YouTube Data API / oEmbed]
    Ingestion -->|Saves| DB[(Local DB - IndexedDB)]
    UI -->|Reads| DB
    UI -->|Controls| Player[YouTube IFrame Player]
    Player -->|Streams| YouTube[YouTube Servers]
```

#### Tech Stack
-   **Frontend:** React (TypeScript), Vite.
-   **State Management:** Zustand or Redux Toolkit.
-   **Storage:** Dexie.js (wrapper for IndexedDB) for metadata storage.
-   **Styling:** Tailwind CSS or CSS Modules.
-   **Desktop Wrapper:** Electron.
-   **API Integration:** YouTube Data API v3 (client-side) or oEmbed (no API key required for basic meta).

### 2.2 Modules

1.  **Ingestion Service:**
    *   `parseUrl(url: string): string | null` (returns Video ID)
    *   `fetchMetadata(videoId: string): Promise<TrackMetadata>`
2.  **Library Service:**
    *   `addTrack(track: Track): Promise<void>`
    *   `removeTrack(id: string): Promise<void>`
    *   `getAllTracks(): Promise<Track[]>`
3.  **Player Controller:**
    *   Wraps the `YT.Player` instance.
    *   Exposes `play`, `pause`, `seekTo`, `loadVideoById`.
    *   Manages event listeners (`onStateChange`, `onError`).

### 2.3 Data Model

**Tracks Table (IndexedDB)**
```typescript
interface Track {
  id: string;             // UUID
  youtubeId: string;      // "dQw4w9WgXcQ"
  title: string;
  channelTitle: string;
  durationSec: number;
  thumbnailUrl: string;
  addedAt: number;        // Timestamp
  lastPlayedAt?: number;
}
```

**Playlists Table**
```typescript
interface Playlist {
  id: string;
  name: string;
  trackIds: string[];     // Array of UUIDs
  createdAt: number;
}
```

### 2.4 UX Flows

1.  **Add Song:**
    *   User clicks "+".
    *   Modal opens.
    *   User pastes `https://youtu.be/...`.
    *   App shows spinner -> Fetches metadata -> Displays preview card.
    *   User clicks "Add to Library".
    *   Toast: "Added [Song Name]".

2.  **Playback:**
    *   User clicks play on a track in the library.
    *   Global player bar updates.
    *   Video player loads in bottom right (pip style) or hidden view.
    *   Audio starts.

### 2.5 Compliance & Constraints
-   **Background Playback:**
    -   *Web/Desktop:* Works if the tab/window is not minimized (browser throttling). Electron can prevent throttling.
    -   *Mobile Web:* Screen off usually stops playback (OS restriction).
    -   *Mobile Native:* Requires specific entitlements; strict review.
    -   *Constraint:* We must communicate to the user that this is a "video player" and playback may stop if the screen is locked on mobile web.

---

## 3. Acceptance Criteria & Test Plan

### 3.1 Acceptance Criteria
-   [ ] **Ingestion:** Pasting a valid YouTube URL extracts ID and fetches correct title/thumbnail.
-   [ ] **Ingestion:** Invalid URLs show an error message.
-   [ ] **Playback:** Clicking a track starts playback within 2 seconds.
-   [ ] **Queue:** Next track plays automatically when current track ends.
-   [ ] **Persistence:** Library persists after refreshing the page.
-   [ ] **Search:** Typing "lofi" filters results to show only matching titles/channels.

### 3.2 Test Plan
-   **Unit Tests:** Regex URL parsing, Queue logic (FIFO), Reducers.
-   **Integration Tests:** Adding a track updates the DB and the UI list.
-   **Manual Testing:**
    -   Test with age-restricted video (verify error handling).
    -   Test with deleted video.
    -   Test network disconnect during playback.

---

## 4. Milestones & Risks

### 4.1 Milestones
1.  **MVP (Week 1):** URL ingestion, LocalStorage/IndexedDB, Basic Play/Pause, List View.
2.  **Beta (Week 2):** Playlists, Queue reordering, Search, Shuffle/Repeat, Electron build.
3.  **v1.0 (Week 3):** UI Polish (Themes), Import/Export backup, PWA Manifest.

### 4.2 Risks
-   **YouTube API Quota:** The Data API has a daily quota.
    -   *Mitigation:* Use oEmbed for metadata where possible (no quota) or cache metadata heavily.
-   **TOS Changes:** YouTube may block embedded players in specific contexts.
    -   *Mitigation:* Keep player visible/compliant size.
-   **Network Dependency:** App is useless offline.
    -   *Mitigation:* Clear "Offline" empty states.
