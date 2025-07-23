import { useState } from "react";
import { Search } from "lucide-react";

interface SearchTerminalProps {
  onSearch: (query: string) => void;
  isLoading?: boolean;
}

export default function SearchTerminal({ onSearch, isLoading = false }: SearchTerminalProps) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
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
    </div>
  );
}
