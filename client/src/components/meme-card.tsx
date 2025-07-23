import { useState } from "react";
import { Heart, Eye, Share, Copy } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Meme } from "@shared/schema";

interface MemeCardProps {
  meme: Meme;
  isFavorite?: boolean;
  onView?: (meme: Meme) => void;
}

export default function MemeCard({ meme, isFavorite = false, onView }: MemeCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const favoriteMutation = useMutation({
    mutationFn: async () => {
      if (isFavorite) {
        await apiRequest("DELETE", `/api/favorites/${meme.id}`);
      } else {
        await apiRequest("POST", "/api/favorites", { memeId: meme.id });
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/favorites"] });
      toast({
        title: isFavorite ? "Removed from favorites" : "Added to favorites",
        description: `${meme.title} ${isFavorite ? 'removed from' : 'added to'} your favorites`,
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update favorites",
        variant: "destructive",
      });
    },
  });

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: meme.title,
          text: `Check out this cat meme: ${meme.title}`,
          url: window.location.href,
        });
      } catch (error) {
        // User cancelled sharing
      }
    } else {
      // Fallback to copying URL
      navigator.clipboard.writeText(window.location.href);
      toast({
        title: "Link copied!",
        description: "Meme link copied to clipboard",
      });
    }
  };

  const handleCopyImage = async () => {
    try {
      const response = await fetch(meme.imageUrl);
      const blob = await response.blob();
      
      if (navigator.clipboard && window.ClipboardItem) {
        await navigator.clipboard.write([
          new ClipboardItem({
            [blob.type]: blob
          })
        ]);
        toast({
          title: "Image copied!",
          description: `${meme.title} copied to clipboard`,
        });
      } else {
        // Fallback: copy image URL
        await navigator.clipboard.writeText(meme.imageUrl);
        toast({
          title: "Image URL copied!",
          description: "Image URL copied to clipboard",
        });
      }
    } catch (error) {
      toast({
        title: "Copy failed",
        description: "Could not copy image to clipboard",
        variant: "destructive",
      });
    }
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={i < rating ? "text-amber" : "text-retro-gray"}>
        ★
      </span>
    ));
  };

  return (
    <div 
      className="meme-card p-4 rounded cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onView?.(meme)}
    >
      <div className="relative overflow-hidden rounded mb-3">
        <img 
          src={meme.imageUrl} 
          alt={meme.title}
          className="w-full h-48 object-cover rounded transition-transform duration-300 hover:scale-105"
          loading="lazy"
        />
        {isHovered && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <div className="text-terminal-green text-sm font-pixel">
              CLICK TO VIEW
            </div>
          </div>
        )}
      </div>
      
      <div className="text-terminal-green font-pixel text-sm mb-2">
        {meme.title}
      </div>
      
      <div className="text-retro-gray text-xs mb-3 flex items-center justify-between">
        <span>SIZE: {meme.size}</span>
        <span className="flex items-center gap-1">
          RATING: {renderStars(meme.rating)}
        </span>
      </div>
      
      <div className="text-retro-gray text-xs mb-3">
        <Eye className="inline-block w-3 h-3 mr-1" />
        {meme.viewCount} views • {meme.category}
      </div>
      
      <div className="flex space-x-2">
        <button 
          className="retro-btn px-3 py-1 text-xs flex-1"
          onClick={(e) => {
            e.stopPropagation();
            onView?.(meme);
          }}
        >
          VIEW
        </button>
        <button 
          className={`retro-btn px-3 py-1 text-xs ${isFavorite ? 'text-neon-pink' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            favoriteMutation.mutate();
          }}
          disabled={favoriteMutation.isPending}
        >
          <Heart className={`w-3 h-3 ${isFavorite ? 'fill-current' : ''}`} />
        </button>
        <button 
          className="retro-btn px-3 py-1 text-xs"
          onClick={(e) => {
            e.stopPropagation();
            handleCopyImage();
          }}
        >
          <Copy className="w-3 h-3" />
        </button>
        <button 
          className="retro-btn px-3 py-1 text-xs"
          onClick={(e) => {
            e.stopPropagation();
            handleShare();
          }}
        >
          <Share className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
}
