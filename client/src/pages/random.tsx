import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Shuffle, RefreshCw } from "lucide-react";
import Layout from "@/components/layout";
import MemeCard from "@/components/meme-card";
import MemeModal from "@/components/meme-modal";
import type { TenorMeme } from "@shared/schema";

export default function Random() {
  const [selectedMeme, setSelectedMeme] = useState<TenorMeme | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  // Fetch random meme
  const { data: randomMeme, refetch, isLoading } = useQuery<TenorMeme>({
    queryKey: ["/api/memes/random"],
    refetchOnWindowFocus: false,
  });



  const generateNewMeme = async (turboMode = false) => {
    setIsGenerating(true);
    
    if (turboMode) {
      console.log('🚀 TURBO MODE ACTIVATED!');
      console.log('QUANTUM CAT GENERATOR: OVERCLOCKED');
      // Minimal delay for turbo mode
      await new Promise(resolve => setTimeout(resolve, 300));
    } else {
      // Add artificial delay for retro effect
      await new Promise(resolve => setTimeout(resolve, 1500));
    }
    
    await refetch();
    setIsGenerating(false);
  };

  const handleViewMeme = (meme: TenorMeme) => {
    setSelectedMeme(meme);
  };

  return (
    <Layout>
      {/* Random Generator Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-pixel terminal-text mb-6">
          [ RANDOM CAT GIF GENERATOR ]
        </h2>
        <div className="text-retro-gray text-sm">
          LIVE CAT GIF RANDOMIZER • POWERED BY TENOR API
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
                  GENERATING LIVE CAT GIF...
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
              onClick={(e) => generateNewMeme(e.shiftKey)}
              disabled={isGenerating || isLoading}
              className="retro-btn px-8 py-4 text-amber font-pixel text-lg disabled:opacity-50 hover:bg-amber hover:text-black transition-colors"
              title="Tip: Hold SHIFT while clicking for TURBO MODE!"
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
          <div>• LIVE API CALLS FETCH RANDOM CAT GIFS FROM TENOR DATABASE</div>
          <div>• EACH GENERATION USES DIFFERENT SEARCH TERMS FOR VARIETY</div>
          <div>• RESULTS ARE PULLED FROM DIFFERENT POSITIONS IN SEARCH RESULTS</div>
          <div>• POWERED BY TENOR'S EXTENSIVE CAT GIF COLLECTION</div>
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
