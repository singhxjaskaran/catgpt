import { useState, useEffect, useCallback } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import Layout from "@/components/layout";
import MemeCard from "@/components/meme-card";
import MemeModal from "@/components/meme-modal";
import SearchTerminal from "@/components/search-terminal";
import type { TenorMeme, Stats, Category } from "@shared/schema";

interface MemesResponse {
  memes: TenorMeme[];
  nextPos: string | null;
  hasMore: boolean;
}

export default function Home() {
  const [, setLocation] = useLocation();
  const [selectedMeme, setSelectedMeme] = useState<TenorMeme | null>(null);
  const [allMemes, setAllMemes] = useState<TenorMeme[]>([]);
  const [nextPos, setNextPos] = useState<string | null>(null);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  // Fetch initial memes
  const { data: initialData, isLoading: memesLoading } = useQuery<MemesResponse>({
    queryKey: ["/api/memes"],
    queryFn: async () => {
      const response = await fetch("/api/memes?limit=20");
      if (!response.ok) throw new Error('Failed to fetch memes');
      return response.json();
    },
  });

  // Update memes when initial data loads
  useEffect(() => {
    if (initialData) {
      setAllMemes(initialData.memes);
      setNextPos(initialData.nextPos);
    }
  }, [initialData]);

  // Load more memes function
  const loadMoreMemes = useCallback(async () => {
    if (!nextPos || isLoadingMore) return;
    
    setIsLoadingMore(true);
    try {
      const response = await fetch(`/api/memes?limit=20&pos=${nextPos}`);
      if (!response.ok) throw new Error('Failed to fetch more memes');
      
      const data: MemesResponse = await response.json();
      
      // Filter out duplicates to prevent React key warnings
      setAllMemes(prev => {
        const existingIds = new Set(prev.map(meme => meme.id));
        const newMemes = data.memes.filter(meme => !existingIds.has(meme.id));
        return [...prev, ...newMemes];
      });
      setNextPos(data.nextPos);
    } catch (error) {
      console.error('Failed to load more memes:', error);
    } finally {
      setIsLoadingMore(false);
    }
  }, [nextPos, isLoadingMore]);

  // Infinite scroll effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.innerHeight + document.documentElement.scrollTop >= document.documentElement.offsetHeight - 1000) {
        loadMoreMemes();
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [loadMoreMemes]);

  // Fetch stats
  const { data: stats } = useQuery<Stats>({
    queryKey: ["/api/stats"],
  });

  // Fetch categories
  const { data: categories = [] } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  const handleSearch = (query: string) => {
    setLocation(`/search?q=${encodeURIComponent(query)}`);
  };

  const handleViewMeme = (meme: TenorMeme) => {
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
          <div className="text-2xl text-amber font-pixel">
            {stats?.online || "---"}
          </div>
          <div className="text-xs text-retro-gray">USERS ONLINE</div>
        </div>
      </div>

      {/* Meme Gallery */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-pixel terminal-text">[ LIVE CAT GIFS FROM TENOR ]</h2>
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
          <>
            <div className="masonry-grid">
              {allMemes?.map((meme) => (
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
            
            {/* Loading indicator for infinite scroll */}
            {isLoadingMore && (
              <div className="text-center py-8">
                <div className="text-terminal-green font-pixel animate-pulse-green">
                  [ LOADING MORE CAT GIFS... ]
                </div>
                <div className="text-retro-gray text-sm mt-2">
                  FETCHING FROM TENOR DATABASE
                </div>
              </div>
            )}
            
            {/* Load More Button */}
            {nextPos && !isLoadingMore && (
              <div className="text-center py-8">
                <button 
                  onClick={loadMoreMemes}
                  className="retro-btn px-8 py-3 text-amber font-pixel"
                >
                  LOAD MORE CAT GIFS
                </button>
                <div className="text-retro-gray text-xs mt-2">
                  OR SCROLL DOWN FOR AUTOMATIC LOADING
                </div>
              </div>
            )}
            
            {/* End of results indicator */}
            {!nextPos && allMemes && allMemes.length > 0 && (
              <div className="text-center py-8">
                <div className="text-amber font-pixel">
                  [ END OF CAT GIF DATABASE ]
                </div>
                <div className="text-retro-gray text-sm mt-2">
                  NO MORE GIFS TO LOAD • SCROLL UP TO REVIEW
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Random Meme Generator */}
      <div className="bg-crt-dark border-2 border-amber rounded p-6 mb-8">
        <h3 className="text-xl font-pixel text-amber mb-4">[ RANDOM MEME GENERATOR ]</h3>
        <div className="flex items-center justify-between">
          <div className="flex-1 mr-4">
            <div className="text-terminal-green text-sm mb-2">READY TO GENERATE RANDOM CAT GIF FROM TENOR...</div>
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
        />
      )}
    </Layout>
  );
}
