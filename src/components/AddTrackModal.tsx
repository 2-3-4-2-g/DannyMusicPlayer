import { useState } from 'react';
import { X, Loader2 } from 'lucide-react';
import { parseVideoId, fetchMetadata } from '../lib/youtube';
import { db } from '../db/db';
import { v4 as uuidv4 } from 'uuid';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const AddTrackModal = ({ isOpen, onClose }: Props) => {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const videoId = parseVideoId(url);
      if (!videoId) throw new Error('Invalid YouTube URL');

      // Check for duplicates
      const existing = await db.tracks.where('youtubeId').equals(videoId).first();
      if (existing) throw new Error('Track already in library');

      const metadata = await fetchMetadata(videoId);
      
      await db.tracks.add({
        id: uuidv4(),
        youtubeId: videoId,
        title: metadata.title,
        channelTitle: metadata.channelTitle,
        thumbnailUrl: metadata.thumbnailUrl,
        durationSec: metadata.durationSec,
        addedAt: Date.now()
      });

      onClose();
      setUrl('');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-zinc-900 p-6 rounded-lg w-full max-w-md border border-zinc-800 shadow-xl">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Add Track</h2>
          <button onClick={onClose}><X size={20} /></button>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input
              type="text"
              placeholder="Paste YouTube URL"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="w-full bg-zinc-800 border border-zinc-700 rounded p-2 focus:outline-none focus:border-white"
            />
          </div>
          
          {error && <p className="text-red-500 text-sm">{error}</p>}
          
          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-white text-black font-bold py-2 rounded hover:bg-zinc-200 disabled:opacity-50 flex justify-center"
          >
            {loading ? <Loader2 className="animate-spin" /> : 'Add to Library'}
          </button>
        </form>
      </div>
    </div>
  );
};
