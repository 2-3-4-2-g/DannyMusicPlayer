import { create } from 'zustand';
import { Track } from '../db/db';

interface PlayerState {
  currentTrack: Track | null;
  isPlaying: boolean;
  queue: Track[];
  queueIndex: number;
  volume: number;
  
  play: (track?: Track) => void;
  pause: () => void;
  setQueue: (tracks: Track[]) => void;
  addToQueue: (track: Track) => void;
  playNext: () => void;
  playPrevious: () => void;
  setVolume: (volume: number) => void;
}

export const usePlayerStore = create<PlayerState>((set, get) => ({
  currentTrack: null,
  isPlaying: false,
  queue: [],
  queueIndex: -1,
  volume: 0.8,

  play: (track) => {
    if (track) {
      const { queue } = get();
      const index = queue.findIndex(t => t.id === track.id);
      
      if (index !== -1) {
         set({ currentTrack: track, queueIndex: index, isPlaying: true });
      } else {
         // If playing a track not in queue, add it to queue and play
         const newQueue = [...queue, track];
         set({ queue: newQueue, currentTrack: track, queueIndex: newQueue.length - 1, isPlaying: true });
      }
    } else {
      if (get().currentTrack) {
        set({ isPlaying: true });
      }
    }
  },

  pause: () => set({ isPlaying: false }),

  setQueue: (tracks) => set({ queue: tracks, queueIndex: -1, currentTrack: null, isPlaying: false }),

  addToQueue: (track) => set((state) => ({ queue: [...state.queue, track] })),

  playNext: () => {
    const { queue, queueIndex } = get();
    if (queueIndex < queue.length - 1) {
      const nextIndex = queueIndex + 1;
      set({ currentTrack: queue[nextIndex], queueIndex: nextIndex, isPlaying: true });
    } else {
        set({ isPlaying: false });
    }
  },

  playPrevious: () => {
    const { queue, queueIndex } = get();
    if (queueIndex > 0) {
      const prevIndex = queueIndex - 1;
      set({ currentTrack: queue[prevIndex], queueIndex: prevIndex, isPlaying: true });
    }
  },
  
  setVolume: (volume) => set({ volume }),
  setProgress: (progress) => set({ progress }),
  setDuration: (duration) => set({ duration })
}));
