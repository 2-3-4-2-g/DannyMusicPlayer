import { useState } from 'react';
import { PlayerBar } from './PlayerBar';
import { Library } from './Library';
import { HiddenPlayer } from './HiddenPlayer';
import { AddTrackModal } from './AddTrackModal';
import { Plus, LayoutList } from 'lucide-react';

export const Layout = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="h-screen flex flex-col bg-zinc-950 text-white overflow-hidden">
      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar (Simplified for MVP) */}
        <div className="w-64 bg-zinc-900 border-r border-zinc-800 flex flex-col">
          <div className="p-6">
             <h1 className="text-xl font-bold flex items-center gap-2">
               <LayoutList className="text-green-500"/> Music App
             </h1>
          </div>
          
          <nav className="flex-1 px-4 space-y-2">
            <button className="w-full flex items-center gap-3 px-4 py-3 bg-zinc-800 rounded-lg text-sm font-medium">
               <LayoutList size={20} /> Library
            </button>
          </nav>
          
          <div className="p-4 border-t border-zinc-800">
             <button 
               onClick={() => setIsModalOpen(true)}
               className="w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white py-2 rounded font-medium transition"
             >
               <Plus size={20} /> Add Track
             </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          <Library />
        </div>
      </div>

      {/* Player Bar */}
      <PlayerBar />
      
      {/* Hidden Player & Modals */}
      <HiddenPlayer />
      <AddTrackModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};
