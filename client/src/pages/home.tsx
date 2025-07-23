import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import Layout from "@/components/layout";
import MemeCard from "@/components/meme-card";
import MemeModal from "@/components/meme-modal";
import SearchTerminal from "@/components/search-terminal";
import type { Meme, Stats, Category } from "@shared/schema";

export default function Home() {
  const [, setLocation] = useLocation();
  const [selectedMeme, setSelectedMeme] = useState<Meme | null>(null);

  // Fetch recent memes
  const { data: memes = [], isLoading: memesLoading } = useQuery<Meme[]>({
    queryKey: ["/api/memes"],
  });

  // Fetch stats
  const { data: stats } = useQuery<Stats>({
    queryKey: ["/api/stats"],
  });

  // Fetch favorites to determine which memes are favorited
  const { data: favorites = [] } = useQuery<Meme[]>({
    queryKey: ["/api/favorites"],
  });

  // Fetch categories
  const { data: categories = [] } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  const favoriteIds = new Set(favorites.map(f => f.id));

  const handleSearch = (query: string) => {
    setLocation(`/search?q=${encodeURIComponent(query)}`);
  };

  const handleViewMeme = (meme: Meme) => {
    setSelectedMeme(meme);
  };

  const generateRandomMeme = () => {
    setLocation("/random");
  };

  return (
    <Layout>
      {/* Search Terminal */}
      <SearchTerminal onSearch={handleSearch} />

      {/* Stats Display */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-crt-dark border border-retro-gray p-4 text-center">
          <div className="text-2xl text-amber font-pixel">
            {stats?.totalMemes || "---"}
          </div>
          <div className="text-xs text-retro-gray">TOTAL MEMES</div>
        </div>
        <div className="bg-crt-dark border border-retro-gray p-4 text-center">
          <div className="text-2xl text-neon-pink font-pixel">
            {stats?.categories || "---"}
          </div>
          <div className="text-xs text-retro-gray">CATEGORIES</div>
        </div>
        <div className="bg-crt-dark border border-retro-gray p-4 text-center">
          <div className="text-2xl text-terminal-green font-pixel">
            {stats?.favorites || "∞"}
          </div>
          <div className="text-xs text-retro-gray">FAVORITES</div>
        </div>
        <div className="bg-crt-dark border border-retro-gray p-4 text-center">
          <div className="text-2xl text-amber font-pixel">
            {stats?.online || "---"}
          </div>
          <div className="text-xs text-retro-gray">USERS ONLINE</div>
        </div>
      </div>

      {/* Meme Gallery */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-pixel terminal-text">[ RECENT MEMES ]</h2>
          <div className="flex space-x-2">
            <button className="retro-btn px-4 py-2 text-xs">GRID</button>
            <button className="retro-btn px-4 py-2 text-xs opacity-50">LIST</button>
          </div>
        </div>

        {memesLoading ? (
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
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {memes.slice(0, 8).map((meme) => (
              <MemeCard
                key={meme.id}
                meme={meme}
                isFavorite={favoriteIds.has(meme.id)}
                onView={handleViewMeme}
              />
            ))}
          </div>
        )}
      </div>

      {/* Random Meme Generator */}
      <div className="bg-crt-dark border-2 border-amber rounded p-6 mb-8">
        <h3 className="text-xl font-pixel text-amber mb-4">[ RANDOM MEME GENERATOR ]</h3>
        <div className="flex items-center justify-between">
          <div className="flex-1 mr-4">
            <div className="text-terminal-green text-sm mb-2">READY TO GENERATE RANDOM CAT MEME...</div>
            <div className="bg-crt-black border border-retro-gray h-4 rounded">
              <div className="bg-terminal-green h-full rounded" style={{ width: "100%" }}></div>
            </div>
          </div>
          <button
            onClick={generateRandomMeme}
            className="retro-btn px-6 py-3 text-amber font-pixel"
          >
            ROLL DICE
          </button>
        </div>
      </div>

      {/* Popular Categories */}
      <div className="mb-8">
        <h3 className="text-xl font-pixel terminal-text mb-6">[ POPULAR CATEGORIES ]</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setLocation(`/categories?category=${category.name}`)}
              className="retro-btn p-3 text-center"
            >
              <div className="font-pixel text-sm">{category.name}</div>
              <div className="text-xs text-retro-gray">{category.count}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Meme Modal */}
      {selectedMeme && (
        <MemeModal
          meme={selectedMeme}
          isOpen={!!selectedMeme}
          onClose={() => setSelectedMeme(null)}
          isFavorite={favoriteIds.has(selectedMeme.id)}
        />
      )}
    </Layout>
  );
}
