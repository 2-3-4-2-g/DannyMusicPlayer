import ReactPlayer from 'react-player/youtube';
import { usePlayerStore } from '../store/usePlayerStore';
import { useEffect, useRef } from 'react';

export const HiddenPlayer = () => {
  const { 
    currentTrack, 
    isPlaying, 
    volume, 
    playNext, 
    pause,
    setProgress,
    setDuration 
  } = usePlayerStore();
  
  const playerRef = useRef<ReactPlayer>(null);

  if (!currentTrack) return null;

  return (
    <div className="fixed bottom-24 right-4 w-80 h-48 bg-black z-50 pointer-events-none opacity-0"> 
      <ReactPlayer
        ref={playerRef}
        url={`https://www.youtube.com/watch?v=${currentTrack.youtubeId}`}
        playing={isPlaying}
        volume={volume}
        controls={false}
        width="100%"
        height="100%"
        onEnded={playNext}
        onPause={pause}
        onProgress={({ playedSeconds }) => setProgress(playedSeconds)}
        onDuration={(d) => setDuration(d)}
        config={{
          playerVars: {
            origin: window.location.origin,
          }
        }}
      />
    </div>
  );
};
