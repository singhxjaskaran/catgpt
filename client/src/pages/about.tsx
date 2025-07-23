import { Terminal, Zap, Heart, Search, Shuffle, Star } from "lucide-react";
import Layout from "@/components/layout";

export default function About() {
  return (
    <Layout>
      {/* About Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-pixel terminal-text mb-6">
          [ ABOUT CATGPT ]
        </h2>
        <div className="text-retro-gray text-sm">
          RETRO CAT MEME SEARCH ENGINE • VERSION 2.1.85
        </div>
      </div>

      {/* ASCII Art Banner */}
      <div className="bg-crt-dark border border-terminal-green rounded p-6 mb-8">
        <div className="ascii-art text-xs text-center">
          <pre>{`
    ╔═══════════════════════════════════════════════════════════╗
    ║     ██████╗  █████╗ ████████╗ ██████╗ ██████╗ ████████╗  ║
    ║    ██╔════╝ ██╔══██╗╚══██╔══╝██╔════╝ ██╔══██╗╚══██╔══╝  ║
    ║    ██║      ███████║   ██║   ██║  ███╗██████╔╝   ██║     ║
    ║    ██║      ██╔══██║   ██║   ██║   ██║██╔═══╝    ██║     ║
    ║    ╚██████╗ ██║  ██║   ██║   ╚██████╔╝██║        ██║     ║
    ║     ╚═════╝ ╚═╝  ╚═╝   ╚═╝    ╚═════╝ ╚═╝        ╚═╝     ║
    ║                                                           ║
    ║              THE ULTIMATE RETRO CAT MEME ENGINE           ║
    ╚═══════════════════════════════════════════════════════════╝
          `}</pre>
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-crt-dark border border-retro-gray rounded p-6">
          <div className="flex items-center mb-4">
            <Search className="w-6 h-6 text-terminal-green mr-3" />
            <h3 className="text-lg font-pixel terminal-text">SEARCH ENGINE</h3>
          </div>
          <div className="text-retro-gray text-sm">
            Advanced cat meme discovery powered by quantum feline algorithms. Search by title, category, or tags.
          </div>
        </div>

        <div className="bg-crt-dark border border-retro-gray rounded p-6">
          <div className="flex items-center mb-4">
            <Shuffle className="w-6 h-6 text-amber mr-3" />
            <h3 className="text-lg font-pixel text-amber">RANDOM GENERATOR</h3>
          </div>
          <div className="text-retro-gray text-sm">
            Quantum randomness meets cat unpredictability. Generate truly random memes on demand.
          </div>
        </div>

        <div className="bg-crt-dark border border-retro-gray rounded p-6">
          <div className="flex items-center mb-4">
            <Heart className="w-6 h-6 text-neon-pink mr-3" />
            <h3 className="text-lg font-pixel text-neon-pink">FAVORITES</h3>
          </div>
          <div className="text-retro-gray text-sm">
            Collect and organize your favorite cat memes in your personal retro vault.
          </div>
        </div>

        <div className="bg-crt-dark border border-retro-gray rounded p-6">
          <div className="flex items-center mb-4">
            <Terminal className="w-6 h-6 text-terminal-green mr-3" />
            <h3 className="text-lg font-pixel terminal-text">RETRO INTERFACE</h3>
          </div>
          <div className="text-retro-gray text-sm">
            Authentic 1980s computing experience with CRT monitor effects and terminal aesthetics.
          </div>
        </div>

        <div className="bg-crt-dark border border-retro-gray rounded p-6">
          <div className="flex items-center mb-4">
            <Star className="w-6 h-6 text-amber mr-3" />
            <h3 className="text-lg font-pixel text-amber">RATING SYSTEM</h3>
          </div>
          <div className="text-retro-gray text-sm">
            Rate and discover the best cat memes based on community ratings and view counts.
          </div>
        </div>

        <div className="bg-crt-dark border border-retro-gray rounded p-6">
          <div className="flex items-center mb-4">
            <Zap className="w-6 h-6 text-neon-pink mr-3" />
            <h3 className="text-lg font-pixel text-neon-pink">CATEGORIES</h3>
          </div>
          <div className="text-retro-gray text-sm">
            Browse organized categories like GRUMPY, KEYBOARD, LASER, and more for targeted discovery.
          </div>
        </div>
      </div>

      {/* System Specifications */}
      <div className="bg-crt-dark border-2 border-terminal-green rounded p-6 mb-8">
        <h3 className="text-xl font-pixel terminal-text mb-6">[ SYSTEM SPECIFICATIONS ]</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-lg font-pixel text-amber mb-3">HARDWARE</h4>
            <div className="text-retro-gray text-sm space-y-1">
              <div>• CPU: FELINE PROCESSING UNIT (FPU)</div>
              <div>• RAM: 640KB CAT MEMORY</div>
              <div>• STORAGE: INFINITE MEME VAULT</div>
              <div>• DISPLAY: AUTHENTIC CRT MONITOR</div>
              <div>• SOUND: RETRO BEEP MODULE</div>
            </div>
          </div>
          <div>
            <h4 className="text-lg font-pixel text-amber mb-3">SOFTWARE</h4>
            <div className="text-retro-gray text-sm space-y-1">
              <div>• OS: CATGPT v2.1.85</div>
              <div>• DATABASE: QUANTUM CAT STORAGE</div>
              <div>• SEARCH: NEURAL FELINE NETWORK</div>
              <div>• UI: TERMINAL INTERFACE v1.0</div>
              <div>• GRAPHICS: VECTOR ASCII ENGINE</div>
            </div>
          </div>
        </div>
      </div>

      {/* History Timeline */}
      <div className="bg-crt-dark border border-retro-gray rounded p-6 mb-8">
        <h3 className="text-xl font-pixel terminal-text mb-6">[ VERSION HISTORY ]</h3>
        <div className="space-y-4">
          <div className="border-l-2 border-terminal-green pl-4">
            <div className="text-amber font-pixel">v2.1.85 - CURRENT</div>
            <div className="text-retro-gray text-sm">
              • Added quantum random generator
              • Improved CRT scanline effects
              • Enhanced meme rating system
            </div>
          </div>
          <div className="border-l-2 border-retro-gray pl-4">
            <div className="text-retro-gray font-pixel">v2.0.42</div>
            <div className="text-retro-gray text-sm">
              • Introduced favorites system
              • Added category browsing
              • Terminal interface upgrade
            </div>
          </div>
          <div className="border-l-2 border-retro-gray pl-4">
            <div className="text-retro-gray font-pixel">v1.5.21</div>
            <div className="text-retro-gray text-sm">
              • Basic search functionality
              • Retro UI implementation
              • Initial meme database
            </div>
          </div>
          <div className="border-l-2 border-retro-gray pl-4">
            <div className="text-retro-gray font-pixel">v1.0.0</div>
            <div className="text-retro-gray text-sm">
              • Project inception
              • First cat meme indexed
              • Terminal boot sequence
            </div>
          </div>
        </div>
      </div>

      {/* Easter Eggs */}
      <div className="bg-crt-dark border border-neon-pink rounded p-6">
        <h3 className="text-xl font-pixel text-neon-pink mb-6">[ EASTER EGGS & SECRETS ]</h3>
        <div className="text-retro-gray text-sm space-y-2">
          <div>• Press CTRL+ALT+C for konami code surprise</div>
          <div>• Type "meow" in the search terminal for hidden commands</div>
          <div>• Click the scanline for secret developer mode</div>
          <div>• Hold SHIFT while generating random memes for turbo mode</div>
          <div>• Double-click the CATGPT logo for retro boot sequence</div>
        </div>
      </div>
    </Layout>
  );
}
