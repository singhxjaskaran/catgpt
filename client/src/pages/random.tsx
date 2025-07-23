import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Shuffle, RefreshCw } from "lucide-react";
import Layout from "@/components/layout";
import MemeCard from "@/components/meme-card";
import MemeModal from "@/components/meme-modal";
import type { Meme } from "@shared/schema";

export default function Random() {
  const [selectedMeme, setSelectedMeme] = useState<Meme | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  // Fetch random meme
  const { data: randomMeme, refetch, isLoading } = useQuery<Meme>({
    queryKey: ["/api/memes/random"],
    refetchOnWindowFocus: false,
  });

  // Fetch favorites to determine if current meme is favorited
  const { data: favorites = [] } = useQuery<Meme[]>({
    queryKey: ["/api/favorites"],
  });

  const favoriteIds = new Set(favorites.map(f => f.id));

  const generateNewMeme = async () => {
    setIsGenerating(true);
    
    // Add artificial delay for retro effect
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    await refetch();
    setIsGenerating(false);
  };

  const handleViewMeme = (meme: Meme) => {
    setSelectedMeme(meme);
  };

  return (
    <Layout>
      {/* Random Generator Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-pixel terminal-text mb-6">
          [ RANDOM MEME GENERATOR ]
        </h2>
        <div className="text-retro-gray text-sm">
          QUANTUM CAT MEME RANDOMIZER • POWERED BY FELINE ALGORITHMS
        </div>
      </div>

      {/* Generator Control Panel */}
      <div className="bg-crt-dark border-2 border-amber rounded p-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div>
            <h3 className="text-xl font-pixel text-amber mb-4">RANDOM GENERATOR STATUS</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-retro-gray">QUANTUM STATE:</span>
                <span className="text-terminal-green">ACTIVE</span>
              </div>
              <div className="flex justify-between">
                <span className="text-retro-gray">RANDOMNESS LEVEL:</span>
                <span className="text-terminal-green">MAXIMUM</span>
              </div>
              <div className="flex justify-between">
                <span className="text-retro-gray">FELINE FACTOR:</span>
                <span className="text-amber">∞</span>
              </div>
            </div>
          </div>
          
          <div className="text-center">
            <div className="mb-4">
              {isGenerating && (
                <div className="text-terminal-green text-sm mb-2">
                  GENERATING QUANTUM CAT MEME...
                </div>
              )}
              <div className="bg-crt-black border border-retro-gray h-6 rounded overflow-hidden">
                {isGenerating ? (
                  <div className="bg-terminal-green h-full rounded animate-pulse-green"></div>
                ) : (
                  <div className="bg-terminal-green h-full rounded" style={{ width: "100%" }}></div>
                )}
              </div>
            </div>
            
            <button
              onClick={generateNewMeme}
              disabled={isGenerating || isLoading}
              className="retro-btn px-8 py-4 text-amber font-pixel text-lg disabled:opacity-50"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="inline-block w-5 h-5 mr-2 animate-spin" />
                  GENERATING...
                </>
              ) : (
                <>
                  <Shuffle className="inline-block w-5 h-5 mr-2" />
                  ROLL DICE
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Random Meme Display */}
      <div className="mb-8">
        {isLoading || isGenerating ? (
          <div className="flex justify-center">
            <div className="meme-card p-4 rounded animate-pulse-green w-full max-w-md">
              <div className="w-full h-64 bg-crt-black rounded mb-3"></div>
              <div className="h-4 bg-crt-black rounded mb-2"></div>
              <div className="h-3 bg-crt-black rounded mb-3"></div>
              <div className="flex space-x-2">
                <div className="h-8 bg-crt-black rounded flex-1"></div>
                <div className="h-8 w-8 bg-crt-black rounded"></div>
                <div className="h-8 w-8 bg-crt-black rounded"></div>
              </div>
            </div>
          </div>
        ) : randomMeme ? (
          <div className="flex justify-center">
            <div className="w-full max-w-md">
              <h3 className="text-lg font-pixel terminal-text mb-4 text-center">
                [ RANDOM MEME #{randomMeme.id} ]
              </h3>
              <MemeCard
                meme={randomMeme}
                isFavorite={favoriteIds.has(randomMeme.id)}
                onView={handleViewMeme}
              />
            </div>
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="ascii-art text-sm mb-4">
              <pre>{`
    ╔═══════════════════════════════════════╗
    ║      QUANTUM GENERATOR OFFLINE        ║
    ║                                       ║
    ║         NO MEMES AVAILABLE            ║
    ╚═══════════════════════════════════════╝
              `}</pre>
            </div>
            <div className="text-retro-gray">
              RANDOM MEME GENERATOR IS CURRENTLY OFFLINE
            </div>
          </div>
        )}
      </div>

      {/* Random Generator Info */}
      <div className="bg-crt-dark border border-retro-gray rounded p-6">
        <h3 className="text-lg font-pixel terminal-text mb-4">[ HOW IT WORKS ]</h3>
        <div className="text-retro-gray text-sm space-y-2">
          <div>• QUANTUM ALGORITHMS SELECT MEMES FROM THE CATGPT DATABASE</div>
          <div>• EACH GENERATION IS TRULY RANDOM USING FELINE UNPREDICTABILITY</div>
          <div>• NO TWO CONSECUTIVE GENERATIONS ARE THE SAME</div>
          <div>• POWERED BY SCHRÖDINGER'S CAT PROBABILITY ENGINE</div>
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
