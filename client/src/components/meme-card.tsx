import { useState } from "react";
import { Share, Copy } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { TenorMeme } from "@shared/schema";

interface MemeCardProps {
  meme: TenorMeme;
  onView?: (meme: TenorMeme) => void;
}

export default function MemeCard({ meme, onView }: MemeCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const { toast } = useToast();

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
      // Check if clipboard API is available
      if (!navigator.clipboard) {
        toast({
          title: "Copy not supported",
          description: "Clipboard API not available in this browser",
          variant: "destructive",
        });
        return;
      }

      toast({
        title: "Copying GIF...",
        description: "Please wait while we fetch the image",
      });

      // Fetch the image through our server to bypass CORS
      const proxyUrl = `/api/proxy-image?url=${encodeURIComponent(meme.imageUrl)}`;
      const response = await fetch(proxyUrl);
      
      if (!response.ok) {
        throw new Error('Failed to fetch image');
      }
      
      const blob = await response.blob();
      
      // Check if ClipboardItem is supported for image copying
      if (window.ClipboardItem && blob.type.startsWith('image/')) {
        await navigator.clipboard.write([
          new ClipboardItem({
            [blob.type]: blob
          })
        ]);
        toast({
          title: "GIF copied!",
          description: "The cat GIF is now in your clipboard. Paste it anywhere!",
        });
      } else {
        // Fallback to URL if image copying not supported
        await navigator.clipboard.writeText(meme.imageUrl);
        toast({
          title: "GIF URL copied!",
          description: "Your browser doesn't support image copying. URL copied instead.",
        });
      }
      
    } catch (error) {
      console.error('Copy failed:', error);
      // Final fallback to URL
      try {
        await navigator.clipboard.writeText(meme.imageUrl);
        toast({
          title: "URL copied instead",
          description: "Couldn't copy the image, but copied the GIF URL",
        });
      } catch (urlError) {
        toast({
          title: "Copy failed",
          description: "Could not copy to clipboard. Try right-clicking the image.",
          variant: "destructive",
        });
      }
    }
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
      
      <div className="text-terminal-green font-pixel text-sm mb-4">
        {meme.title}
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
