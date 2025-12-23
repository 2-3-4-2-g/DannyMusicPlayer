import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/db';
import { usePlayerStore } from '../store/usePlayerStore';
import { Play, Trash2 } from 'lucide-react';

export const Library = () => {
  const tracks = useLiveQuery(() => db.tracks.toArray());
  const { play, currentTrack, setQueue } = usePlayerStore();

  if (!tracks) return <div className="p-8">Loading library...</div>;

  const handlePlay = (track: any) => {
    // When playing from library, maybe we want to set the queue to the library list?
    // For now, let's just play.
    // Ideally: setQueue(tracks) and then play(track)
    // But play(track) just adds to queue if not present.
    // Let's optimize:
    setQueue(tracks); // Set full queue
    play(track); // Play specific track
  };

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-6">Library</h2>
      
      <div className="grid gap-4">
        {tracks.map(track => (
          <div 
            key={track.id}
            className={`flex items-center gap-4 p-3 rounded-lg hover:bg-zinc-800/50 group transition ${currentTrack?.id === track.id ? 'bg-zinc-800' : ''}`}
          >
            <div className="relative w-16 h-16 flex-shrink-0">
               <img src={track.thumbnailUrl} alt={track.title} className="w-full h-full object-cover rounded" />
               <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition cursor-pointer" onClick={() => handlePlay(track)}>
                 <button className="bg-white rounded-full p-1">
                   <Play size={16} className="text-black ml-0.5" />
                 </button>
               </div>
            </div>
            
            <div className="flex-1 min-w-0">
              <h3 className={`font-medium truncate ${currentTrack?.id === track.id ? 'text-green-400' : 'text-white'}`}>{track.title}</h3>
              <p className="text-sm text-zinc-400 truncate">{track.channelTitle}</p>
            </div>

            <button 
              onClick={() => db.tracks.delete(track.id)}
              className="p-2 text-zinc-600 hover:text-red-500 opacity-0 group-hover:opacity-100 transition"
            >
              <Trash2 size={18} />
            </button>
          </div>
        ))}
        
        {tracks.length === 0 && (
            <div className="text-center text-zinc-500 mt-12">
                No tracks yet. Click "+" to add some music!
            </div>
        )}
      </div>
    </div>
  );
};
