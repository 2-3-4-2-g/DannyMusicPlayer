import { Play, Pause, SkipBack, SkipForward, Volume2, Shuffle } from 'lucide-react';
import { usePlayerStore } from '../store/usePlayerStore';

function formatTime(seconds: number) {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export const PlayerBar = () => {
  const { 
    currentTrack, 
    isPlaying, 
    play, 
    pause, 
    playNext, 
    playPrevious, 
    volume, 
    setVolume,
    progress,
    duration,
    shuffleQueue
  } = usePlayerStore();

  if (!currentTrack) return null;

  return (
    <div className="h-20 bg-zinc-900 border-t border-zinc-800 flex items-center px-4 justify-between z-40 relative">
      {/* Track Info */}
      <div className="flex items-center gap-4 w-1/3">
        <img 
          src={currentTrack.thumbnailUrl} 
          alt={currentTrack.title} 
          className="w-14 h-14 rounded object-cover"
        />
        <div className="truncate">
          <h4 className="text-sm font-medium truncate">{currentTrack.title}</h4>
          <p className="text-xs text-zinc-400 truncate">{currentTrack.channelTitle}</p>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col items-center gap-2 w-1/3">
        <div className="flex items-center gap-6">
          <button onClick={shuffleQueue} className="text-zinc-400 hover:text-white transition">
            <Shuffle size={20} />
          </button>
          <button onClick={playPrevious} className="text-zinc-400 hover:text-white transition">
            <SkipBack size={20} />
          </button>
          <button 
            onClick={() => isPlaying ? pause() : play()} 
            className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:scale-105 transition"
          >
            {isPlaying ? <Pause size={20} className="text-black" /> : <Play size={20} className="text-black ml-1" />}
          </button>
          <button onClick={playNext} className="text-zinc-400 hover:text-white transition">
            <SkipForward size={20} />
          </button>
        </div>
        <div className="flex items-center gap-2 w-full max-w-md text-xs text-zinc-400">
          <span>{formatTime(progress)}</span>
          <div className="h-1 flex-1 bg-zinc-800 rounded-full overflow-hidden">
            <div 
              className="h-full bg-white" 
              style={{ width: `${(progress / (duration || 1)) * 100}%` }}
            />
          </div>
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      {/* Volume */}
      <div className="flex items-center justify-end gap-2 w-1/3">
        <Volume2 size={20} className="text-zinc-400" />
        <input 
          type="range" 
          min="0" 
          max="1" 
          step="0.01" 
          value={volume} 
          onChange={(e) => setVolume(parseFloat(e.target.value))}
          className="w-24 accent-white h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer"
        />
      </div>
    </div>
  );
};
