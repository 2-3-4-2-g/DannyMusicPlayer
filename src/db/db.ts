import Dexie, { Table } from 'dexie';

export interface Track {
  id: string;             // UUID
  youtubeId: string;
  title: string;
  channelTitle: string;
  durationSec: number;
  thumbnailUrl: string;
  addedAt: number;
  lastPlayedAt?: number;
}

export interface Playlist {
  id: string;
  name: string;
  trackIds: string[];
  createdAt: number;
}

export class MusicDatabase extends Dexie {
  tracks!: Table<Track>;
  playlists!: Table<Playlist>;

  constructor() {
    super('MusicPlayerDB');
    this.version(1).stores({
      tracks: 'id, youtubeId, title, channelTitle, addedAt, lastPlayedAt',
      playlists: 'id, name, createdAt'
    });
  }
}

export const db = new MusicDatabase();
