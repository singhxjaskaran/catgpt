import { X, Heart, Share, Download, Eye, Copy } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Meme } from "@shared/schema";

interface MemeModalProps {
  meme: Meme;
  isOpen: boolean;
  onClose: () => void;
  isFavorite?: boolean;
}

export default function MemeModal({ meme, isOpen, onClose, isFavorite = false }: MemeModalProps) {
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
      navigator.clipboard.writeText(window.location.href);
      toast({
        title: "Link copied!",
        description: "Meme link copied to clipboard",
      });
    }
  };

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = meme.imageUrl;
    link.download = meme.filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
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

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4">
      <div className="bg-crt-dark border-2 border-terminal-green rounded-lg max-w-4xl max-h-[90vh] overflow-auto relative">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 retro-btn p-2 z-10"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="p-6">
          {/* Header */}
          <div className="mb-6">
            <h2 className="text-2xl font-pixel terminal-text mb-2">{meme.title}</h2>
            <div className="text-retro-gray text-sm">
              CATEGORY: {meme.category} • SIZE: {meme.size} • 
              <Eye className="inline-block w-4 h-4 mx-1" />
              {meme.viewCount} VIEWS
            </div>
          </div>

          {/* Image */}
          <div className="mb-6 text-center">
            <img
              src={meme.imageUrl}
              alt={meme.title}
              className="max-w-full max-h-96 object-contain rounded border border-terminal-green"
            />
          </div>

          {/* Rating */}
          <div className="mb-6 text-center">
            <div className="text-retro-gray text-sm mb-2">RATING:</div>
            <div className="text-2xl">
              {renderStars(meme.rating)}
            </div>
          </div>

          {/* Tags */}
          {meme.tags && meme.tags.length > 0 && (
            <div className="mb-6">
              <div className="text-retro-gray text-sm mb-2">TAGS:</div>
              <div className="flex flex-wrap gap-2">
                {meme.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="bg-crt-black border border-retro-gray px-2 py-1 text-xs text-terminal-green font-pixel"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex justify-center space-x-4">
            <button
              onClick={() => favoriteMutation.mutate()}
              disabled={favoriteMutation.isPending}
              className={`retro-btn px-6 py-2 flex items-center gap-2 ${
                isFavorite ? 'text-neon-pink' : ''
              }`}
            >
              <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
              {isFavorite ? 'UNFAVORITE' : 'FAVORITE'}
            </button>
            
            <button
              onClick={handleCopyImage}
              className="retro-btn px-6 py-2 flex items-center gap-2"
            >
              <Copy className="w-4 h-4" />
              COPY
            </button>
            
            <button
              onClick={handleShare}
              className="retro-btn px-6 py-2 flex items-center gap-2"
            >
              <Share className="w-4 h-4" />
              SHARE
            </button>
            
            <button
              onClick={handleDownload}
              className="retro-btn px-6 py-2 flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              DOWNLOAD
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
