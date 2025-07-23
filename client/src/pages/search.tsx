import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import Layout from "@/components/layout";
import MemeCard from "@/components/meme-card";
import MemeModal from "@/components/meme-modal";
import SearchTerminal from "@/components/search-terminal";
import type { Meme } from "@shared/schema";

export default function Search() {
  const [location, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMeme, setSelectedMeme] = useState<Meme | null>(null);

  // Extract query from URL
  useEffect(() => {
    const urlParams = new URLSearchParams(location.split('?')[1] || '');
    const query = urlParams.get('q') || '';
    setSearchQuery(query);
  }, [location]);

  // Fetch search results
  const { data: searchResults = [], isLoading: searchLoading } = useQuery<Meme[]>({
    queryKey: ["/api/memes/search", { q: searchQuery }],
    enabled: !!searchQuery,
  });

  // Fetch favorites to determine which memes are favorited
  const { data: favorites = [] } = useQuery<Meme[]>({
    queryKey: ["/api/favorites"],
  });

  const favoriteIds = new Set(favorites.map(f => f.id));

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setLocation(`/search?q=${encodeURIComponent(query)}`);
  };

  const handleViewMeme = (meme: Meme) => {
    setSelectedMeme(meme);
  };

  return (
    <Layout>
      {/* Search Terminal */}
      <SearchTerminal onSearch={handleSearch} isLoading={searchLoading} />

      {/* Search Results */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-pixel terminal-text">
            {searchQuery ? `[ SEARCH RESULTS FOR "${searchQuery.toUpperCase()}" ]` : "[ ENTER SEARCH QUERY ]"}
          </h2>
          {searchResults.length > 0 && (
            <div className="text-retro-gray text-sm">
              {searchResults.length} RESULTS FOUND
            </div>
          )}
        </div>

        {!searchQuery ? (
          <div className="text-center py-12">
            <div className="ascii-art text-sm mb-4">
              <pre>{`
    ╔═══════════════════════════════════════╗
    ║     ENTER SEARCH TERMS TO BEGIN       ║
    ║                                       ║
    ║  TRY: "keyboard", "grumpy", "laser"   ║
    ╚═══════════════════════════════════════╝
              `}</pre>
            </div>
            <div className="text-retro-gray">
              USE THE TERMINAL ABOVE TO SEARCH FOR CAT MEMES
            </div>
          </div>
        ) : searchLoading ? (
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
        ) : searchResults.length === 0 ? (
          <div className="text-center py-12">
            <div className="ascii-art text-sm mb-4">
              <pre>{`
    ╔═══════════════════════════════════════╗
    ║          NO RESULTS FOUND             ║
    ║                                       ║
    ║      TRY A DIFFERENT SEARCH TERM      ║
    ╚═══════════════════════════════════════╝
              `}</pre>
            </div>
            <div className="text-retro-gray">
              NO MEMES MATCH YOUR SEARCH QUERY: "{searchQuery.toUpperCase()}"
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {searchResults.map((meme) => (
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
