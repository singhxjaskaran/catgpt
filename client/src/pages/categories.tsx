import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import Layout from "@/components/layout";
import MemeCard from "@/components/meme-card";
import MemeModal from "@/components/meme-modal";
import type { Meme, Category } from "@shared/schema";

export default function Categories() {
  const [location, setLocation] = useLocation();
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [selectedMeme, setSelectedMeme] = useState<Meme | null>(null);

  // Extract category from URL
  useEffect(() => {
    const urlParams = new URLSearchParams(location.split('?')[1] || '');
    const category = urlParams.get('category') || '';
    setSelectedCategory(category);
  }, [location]);

  // Fetch all categories
  const { data: categories = [] } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  // Fetch memes by category
  const { data: categoryMemes = [], isLoading: memesLoading } = useQuery<Meme[]>({
    queryKey: ["/api/memes/category", selectedCategory],
    enabled: !!selectedCategory,
  });

  // Fetch favorites to determine which memes are favorited
  const { data: favorites = [] } = useQuery<Meme[]>({
    queryKey: ["/api/favorites"],
  });

  const favoriteIds = new Set(favorites.map(f => f.id));

  const handleCategorySelect = (categoryName: string) => {
    setSelectedCategory(categoryName);
    setLocation(`/categories?category=${categoryName}`);
  };

  const handleViewMeme = (meme: Meme) => {
    setSelectedMeme(meme);
  };

  return (
    <Layout>
      {/* Category Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-pixel terminal-text mb-6">
          {selectedCategory ? `[ CATEGORY: ${selectedCategory} ]` : "[ ALL CATEGORIES ]"}
        </h2>
      </div>

      {/* Category Grid */}
      <div className="mb-8">
        <h3 className="text-xl font-pixel terminal-text mb-6">[ SELECT CATEGORY ]</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => handleCategorySelect(category.name)}
              className={`retro-btn p-3 text-center ${
                selectedCategory === category.name ? 'bg-opacity-20 bg-green-500' : ''
              }`}
            >
              <div className="font-pixel text-sm">{category.name}</div>
              <div className="text-xs text-retro-gray">{category.count}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Category Memes */}
      <div className="mb-8">
        {!selectedCategory ? (
          <div className="text-center py-12">
            <div className="ascii-art text-sm mb-4">
              <pre>{`
    ╔═══════════════════════════════════════╗
    ║      SELECT A CATEGORY ABOVE          ║
    ║                                       ║
    ║     TO VIEW MEMES IN THAT CATEGORY    ║
    ╚═══════════════════════════════════════╝
              `}</pre>
            </div>
            <div className="text-retro-gray">
              BROWSE MEMES BY CATEGORY FOR EASIER DISCOVERY
            </div>
          </div>
        ) : memesLoading ? (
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
        ) : categoryMemes.length === 0 ? (
          <div className="text-center py-12">
            <div className="ascii-art text-sm mb-4">
              <pre>{`
    ╔═══════════════════════════════════════╗
    ║         NO MEMES FOUND IN             ║
    ║           ${selectedCategory.padStart(15)}               ║
    ║      TRY ANOTHER CATEGORY             ║
    ╚═══════════════════════════════════════╝
              `}</pre>
            </div>
            <div className="text-retro-gray">
              NO MEMES FOUND IN THE {selectedCategory} CATEGORY
            </div>
          </div>
        ) : (
          <>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-pixel terminal-text">
                [ {categoryMemes.length} MEMES IN {selectedCategory} ]
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {categoryMemes.map((meme) => (
                <MemeCard
                  key={meme.id}
                  meme={meme}
                  isFavorite={favoriteIds.has(meme.id)}
                  onView={handleViewMeme}
                />
              ))}
            </div>
          </>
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
