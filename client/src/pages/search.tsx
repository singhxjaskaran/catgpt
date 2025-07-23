import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import Layout from "@/components/layout";
import MemeCard from "@/components/meme-card";
import MemeModal from "@/components/meme-modal";
import SearchTerminal from "@/components/search-terminal";
import type { TenorMeme } from "@shared/schema";

export default function Search() {
  const [location, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMeme, setSelectedMeme] = useState<TenorMeme | null>(null);

  // Extract query from URL
  useEffect(() => {
    const urlParams = new URLSearchParams(location.split('?')[1] || '');
    const query = urlParams.get('q') || '';
    setSearchQuery(query);
  }, [location]);

  // Fetch search results
  const { data: searchResults = [], isLoading: searchLoading } = useQuery<TenorMeme[]>({
    queryKey: ["/api/memes/search", searchQuery],
    queryFn: async () => {
      const response = await fetch(`/api/memes/search?q=${encodeURIComponent(searchQuery)}`);
      if (!response.ok) {
        throw new Error('Search failed');
      }
      return response.json();
    },
    enabled: !!searchQuery,
  });



  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setLocation(`/search?q=${encodeURIComponent(query)}`);
  };

  const handleViewMeme = (meme: TenorMeme) => {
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
    ║  TRY: "funny", "cute", "grumpy"       ║
    ║       "dancing", "sleeping", "happy"  ║
    ╚═══════════════════════════════════════╝
              `}</pre>
            </div>
            <div className="text-retro-gray">
              USE THE TERMINAL ABOVE TO SEARCH FOR LIVE CAT GIFS FROM TENOR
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
          <div className="masonry-grid">
            {searchResults.map((meme) => (
              <div 
                key={meme.id}
                className="masonry-item break-inside-avoid mb-6"
                style={{
                  width: '100%',
                  maxWidth: meme.aspectRatio > 1.5 ? '400px' : meme.aspectRatio < 0.7 ? '250px' : '320px'
                }}
              >
                <MemeCard
                  meme={meme}
                  onView={handleViewMeme}
                />
              </div>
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
        />
      )}
    </Layout>
  );
}
