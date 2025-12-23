import { create } from 'zustand';
import { Track } from '../db/db';

interface PlayerState {
  currentTrack: Track | null;
  isPlaying: boolean;
  queue: Track[];
  queueIndex: number;
  volume: number;
  progress: number;
  duration: number;
  
  play: (track?: Track) => void;
  pause: () => void;
  setQueue: (tracks: Track[]) => void;
  addToQueue: (track: Track) => void;
  playNext: () => void;
  playPrevious: () => void;
  setVolume: (volume: number) => void;
  setProgress: (progress: number) => void;
  setDuration: (duration: number) => void;
  shuffleQueue: () => void;
}

export const usePlayerStore = create<PlayerState>((set, get) => ({
  currentTrack: null,
  isPlaying: false,
  queue: [],
  queueIndex: -1,
  volume: 0.8,
  progress: 0,
  duration: 0,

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
  setDuration: (duration) => set({ duration }),
  
  shuffleQueue: () => {
    const { queue, queueIndex } = get();
    if (queue.length <= 1) return;
    
    if (queueIndex < 0) {
      const shuffled = [...queue];
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      set({ queue: shuffled });
      return;
    }
    
    const current = queue[queueIndex];
    const remaining = queue.filter((_, idx) => idx !== queueIndex);
    for (let i = remaining.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [remaining[i], remaining[j]] = [remaining[j], remaining[i]];
    }
    
    const before = remaining.slice(0, Math.min(queueIndex, remaining.length));
    const after = remaining.slice(Math.min(queueIndex, remaining.length));
    const newQueue = [...before, current, ...after];
    
    set({ queue: newQueue });
  }
}));
