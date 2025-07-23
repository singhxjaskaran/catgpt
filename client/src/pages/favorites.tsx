import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Layout from "@/components/layout";
import MemeCard from "@/components/meme-card";
import MemeModal from "@/components/meme-modal";
import type { Meme } from "@shared/schema";

export default function Favorites() {
  const [selectedMeme, setSelectedMeme] = useState<Meme | null>(null);

  // Fetch favorites
  const { data: favorites = [], isLoading: favoritesLoading } = useQuery<Meme[]>({
    queryKey: ["/api/favorites"],
  });

  const handleViewMeme = (meme: Meme) => {
    setSelectedMeme(meme);
  };

  return (
    <Layout>
      {/* Favorites Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-pixel terminal-text mb-6">
          [ YOUR FAVORITE MEMES ]
        </h2>
        {favorites.length > 0 && (
          <div className="text-retro-gray text-sm">
            {favorites.length} MEMES IN YOUR FAVORITES COLLECTION
          </div>
        )}
      </div>

      {/* Favorites Grid */}
      <div className="mb-8">
        {favoritesLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 8 }, (_, i) => (
              <div key={i} className="meme-card p-4 rounded animate-pulse-green">
                <div className="w-full h-48 bg-crt-black rounded mb-3"></div>
                <div className="h-4 bg-crt-black rounded mb-2"></div>
                <div className="h-3 bg-crt-black rounded mb-3"></div>
                <div className="flex space-x-2">
                  <div className="h-8 bg-crt-black rounded flex-1"></div>
                  <div className="h-8 w-8 bg-crt-black rounded"></div>
                  <div className="h-8 w-8 bg-crt-black rounded"></div>
                </div>
              </div>
            ))}
          </div>
        ) : favorites.length === 0 ? (
          <div className="text-center py-12">
            <div className="ascii-art text-sm mb-4">
              <pre>{`
    ╔═══════════════════════════════════════╗
    ║       NO FAVORITE MEMES YET           ║
    ║                                       ║
    ║   START ADDING MEMES TO FAVORITES     ║
    ║        BY CLICKING THE ♥ BUTTON       ║
    ╚═══════════════════════════════════════╝
              `}</pre>
            </div>
            <div className="text-retro-gray mb-6">
              YOUR FAVORITE MEMES WILL APPEAR HERE ONCE YOU START COLLECTING THEM
            </div>
            <button
              onClick={() => window.location.href = '/'}
              className="retro-btn px-6 py-3 text-terminal-green font-pixel"
            >
              BROWSE MEMES
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {favorites.map((meme) => (
              <MemeCard
                key={meme.id}
                meme={meme}
                isFavorite={true}
                onView={handleViewMeme}
              />
            ))}
          </div>
        )}
      </div>

      {/* Stats */}
      {favorites.length > 0 && (
        <div className="bg-crt-dark border-2 border-terminal-green rounded p-6 mb-8">
          <h3 className="text-xl font-pixel terminal-text mb-4">[ FAVORITES STATISTICS ]</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-2xl text-amber font-pixel">
                {favorites.length}
              </div>
              <div className="text-xs text-retro-gray">TOTAL FAVORITES</div>
            </div>
            <div className="text-center">
              <div className="text-2xl text-neon-pink font-pixel">
                {new Set(favorites.map(f => f.category)).size}
              </div>
              <div className="text-xs text-retro-gray">CATEGORIES</div>
            </div>
            <div className="text-center">
              <div className="text-2xl text-terminal-green font-pixel">
                {Math.round(favorites.reduce((sum, f) => sum + f.rating, 0) / favorites.length * 10) / 10}
              </div>
              <div className="text-xs text-retro-gray">AVG RATING</div>
            </div>
          </div>
        </div>
      )}

      {/* Meme Modal */}
      {selectedMeme && (
        <MemeModal
          meme={selectedMeme}
          isOpen={!!selectedMeme}
          onClose={() => setSelectedMeme(null)}
          isFavorite={true}
        />
      )}
    </Layout>
  );
}
