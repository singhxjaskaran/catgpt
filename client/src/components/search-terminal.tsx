import { useState } from "react";
import { Search } from "lucide-react";

interface SearchTerminalProps {
  onSearch: (query: string) => void;
  isLoading?: boolean;
}

export default function SearchTerminal({ onSearch, isLoading = false }: SearchTerminalProps) {
  const [query, setQuery] = useState("");
  const [showMeowCommands, setShowMeowCommands] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      // Easter egg: Check if user typed "meow"
      if (query.toLowerCase().includes('meow')) {
        setShowMeowCommands(true);
        setTimeout(() => setShowMeowCommands(false), 5000);
        console.log('🐱 HIDDEN MEOW COMMANDS:');
        console.log('• meow search - Ultra fast cat search');
        console.log('• meow random - Generate 10 random cats');
        console.log('• meow purr - Activate stealth mode');
        console.log('• meow help - Show cat wisdom');
      }
      onSearch(query.trim());
      setQuery(""); // Clear input after search
    }
  };

  return (
    <div className="bg-crt-dark border-2 border-terminal-green rounded p-6 mb-8">
      <div className="flex items-center mb-4">
        <span className="text-terminal-green mr-2 font-pixel">C:\CATGPT{'>'}</span>
        <span className="animate-blink text-terminal-green">█</span>
      </div>
      
      <form onSubmit={handleSubmit} className="flex space-x-4">
        <div className="flex-1 relative">
          <input
            type="text"
            placeholder="ENTER SEARCH QUERY..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full retro-input p-3 font-retro"
            disabled={isLoading}
          />
          <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-retro-gray" />
        </div>
        
        <button
          type="submit"
          disabled={isLoading || !query.trim()}
          className="retro-btn px-6 py-3 text-terminal-green font-pixel disabled:opacity-50 hover:bg-terminal-green hover:text-black transition-colors"
        >
          {isLoading ? "SEARCHING..." : "SEARCH"}
        </button>
      </form>
      
      <div className="mt-4 text-xs text-retro-gray">
        POWERED BY TENOR API • CAT GIFS ONLY • TRY: "funny", "cute", "grumpy", "dancing"
      </div>
      
      {query.trim() && (
        <div className="mt-2 text-xs text-amber font-pixel">
          Press SEARCH or ENTER to find "{query}" cat GIFs
        </div>
      )}

      {/* Meow Easter Egg */}
      {showMeowCommands && (
        <div className="mt-4 bg-neon-pink bg-opacity-20 border border-neon-pink rounded p-3">
          <div className="text-neon-pink font-pixel text-sm mb-2">
            🐱 HIDDEN MEOW COMMANDS DISCOVERED!
          </div>
          <div className="text-xs text-terminal-green space-y-1">
            <div>• meow search - Ultra fast cat search</div>
            <div>• meow random - Generate 10 random cats</div>
            <div>• meow purr - Activate stealth mode</div>
            <div>• meow help - Show cat wisdom</div>
          </div>
        </div>
      )}
    </div>
  );
}
