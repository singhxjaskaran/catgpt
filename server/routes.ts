import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertMemeSchema, insertFavoriteSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Meme routes
  app.get("/api/memes", async (req, res) => {
    try {
      // Use Tenor API for trending cat GIFs on homepage
      const tenorApiKey = process.env.TENOR_API_KEY;
      if (!tenorApiKey) {
        return res.status(500).json({ message: "Tenor API key not configured" });
      }

      // Support pagination
      const limit = parseInt(req.query.limit as string) || 20;
      const pos = req.query.pos as string || "";
      
      let tenorUrl = `https://tenor.googleapis.com/v2/search?q=cat%20funny&key=${tenorApiKey}&client_key=catgpt&limit=${limit}&media_filter=gif`;
      if (pos) {
        tenorUrl += `&pos=${pos}`;
      }
      
      const response = await fetch(tenorUrl);
      if (!response.ok) {
        throw new Error(`Tenor API error: ${response.status}`);
      }

      const data = await response.json();
      
      // Transform Tenor results to match our meme structure
      const memes = data.results.map((gif: any, index: number) => ({
        id: `tenor_${gif.id}`,
        title: gif.content_description || `FEATURED_CAT_${index + 1}.GIF`,
        filename: `${gif.id}.gif`,
        imageUrl: gif.media_formats.gif?.url || gif.media_formats.mediumgif?.url,
        category: "FEATURED",
        size: gif.media_formats.gif?.size || "UNKNOWN",
        rating: Math.floor(Math.random() * 5) + 1,
        tags: gif.tags || [],
        viewCount: Math.floor(Math.random() * 10000) + 100,
        created: new Date().toISOString(),
        width: gif.media_formats.gif?.dims?.[0] || gif.media_formats.mediumgif?.dims?.[0] || 300,
        height: gif.media_formats.gif?.dims?.[1] || gif.media_formats.mediumgif?.dims?.[1] || 300,
        aspectRatio: gif.media_formats.gif?.dims ? gif.media_formats.gif.dims[0] / gif.media_formats.gif.dims[1] : 1
      }));

      res.json({
        memes,
        nextPos: data.next || null,
        hasMore: !!data.next
      });
    } catch (error) {
      console.error('Featured cat GIFs error:', error);
      // Fallback to local storage if Tenor fails
      try {
        const memes = await storage.getAllMemes();
        res.json({
          memes,
          nextPos: null,
          hasMore: false
        });
      } catch (fallbackError) {
        res.status(500).json({ message: "Failed to fetch cat GIFs" });
      }
    }
  });

  app.get("/api/memes/search", async (req, res) => {
    try {
      const query = req.query.q as string;
      if (!query) {
        return res.status(400).json({ message: "Search query is required" });
      }

      // Use Tenor API for live cat GIF search
      const tenorApiKey = process.env.TENOR_API_KEY;
      if (!tenorApiKey) {
        return res.status(500).json({ message: "Tenor API key not configured" });
      }

      // Ensure cat-related search by prefixing with "cat"
      const catQuery = query.toLowerCase().includes('cat') ? query : `cat ${query}`;
      const limit = 20;
      const tenorUrl = `https://tenor.googleapis.com/v2/search?q=${encodeURIComponent(catQuery)}&key=${tenorApiKey}&client_key=catgpt&limit=${limit}&media_filter=gif`;
      
      const response = await fetch(tenorUrl);
      if (!response.ok) {
        throw new Error(`Tenor API error: ${response.status}`);
      }

      const data = await response.json();
      
      // Transform Tenor results to match our meme structure
      const memes = data.results.map((gif: any, index: number) => ({
        id: `tenor_${gif.id}`,
        title: gif.content_description || `CAT_GIF_${index + 1}.GIF`,
        filename: `${gif.id}.gif`,
        imageUrl: gif.media_formats.gif?.url || gif.media_formats.mediumgif?.url,
        category: "TENOR",
        size: gif.media_formats.gif?.size || "UNKNOWN",
        rating: Math.floor(Math.random() * 5) + 1,
        tags: gif.tags || [],
        viewCount: Math.floor(Math.random() * 10000) + 100,
        created: new Date().toISOString(),
        width: gif.media_formats.gif?.dims?.[0] || gif.media_formats.mediumgif?.dims?.[0] || 300,
        height: gif.media_formats.gif?.dims?.[1] || gif.media_formats.mediumgif?.dims?.[1] || 300,
        aspectRatio: gif.media_formats.gif?.dims ? gif.media_formats.gif.dims[0] / gif.media_formats.gif.dims[1] : 1
      }));

      res.json(memes);
    } catch (error) {
      console.error('Tenor search error:', error);
      res.status(500).json({ message: "Failed to search cat GIFs" });
    }
  });

  app.get("/api/memes/category/:category", async (req, res) => {
    try {
      const { category } = req.params;
      const memes = await storage.getMemesByCategory(category);
      res.json(memes);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch memes by category" });
    }
  });

  app.get("/api/memes/random", async (req, res) => {
    try {
      // Use Tenor API for random cat GIF
      const tenorApiKey = process.env.TENOR_API_KEY;
      if (!tenorApiKey) {
        return res.status(500).json({ message: "Tenor API key not configured" });
      }

      // Random cat search terms for variety
      const catTerms = ['cat funny', 'cute cat', 'cat reaction', 'cat meme', 'silly cat', 'cat dancing', 'cat sleeping', 'grumpy cat'];
      const randomTerm = catTerms[Math.floor(Math.random() * catTerms.length)];
      const randomOffset = Math.floor(Math.random() * 50); // Get from different positions
      
      const tenorUrl = `https://tenor.googleapis.com/v2/search?q=${encodeURIComponent(randomTerm)}&key=${tenorApiKey}&client_key=catgpt&limit=1&pos=${randomOffset}&media_filter=gif`;
      
      const response = await fetch(tenorUrl);
      if (!response.ok) {
        throw new Error(`Tenor API error: ${response.status}`);
      }

      const data = await response.json();
      
      if (!data.results || data.results.length === 0) {
        return res.status(404).json({ message: "No cat GIFs available" });
      }

      const gif = data.results[0];
      const meme = {
        id: `tenor_${gif.id}`,
        title: gif.content_description || `RANDOM_CAT_GIF.GIF`,
        filename: `${gif.id}.gif`,
        imageUrl: gif.media_formats.gif?.url || gif.media_formats.mediumgif?.url,
        category: "RANDOM",
        size: gif.media_formats.gif?.size || "UNKNOWN",
        rating: Math.floor(Math.random() * 5) + 1,
        tags: gif.tags || [],
        viewCount: Math.floor(Math.random() * 10000) + 100,
        created: new Date().toISOString(),
        width: gif.media_formats.gif?.dims?.[0] || gif.media_formats.mediumgif?.dims?.[0] || 300,
        height: gif.media_formats.gif?.dims?.[1] || gif.media_formats.mediumgif?.dims?.[1] || 300,
        aspectRatio: gif.media_formats.gif?.dims ? gif.media_formats.gif.dims[0] / gif.media_formats.gif.dims[1] : 1
      };

      res.json(meme);
    } catch (error) {
      console.error('Random cat GIF error:', error);
      res.status(500).json({ message: "Failed to fetch random cat GIF" });
    }
  });

  app.get("/api/memes/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid meme ID" });
      }
      
      const meme = await storage.getMeme(id);
      if (!meme) {
        return res.status(404).json({ message: "Meme not found" });
      }
      
      // Increment view count
      await storage.incrementViewCount(id);
      
      res.json(meme);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch meme" });
    }
  });

  app.post("/api/memes", async (req, res) => {
    try {
      const validatedData = insertMemeSchema.parse(req.body);
      const meme = await storage.createMeme(validatedData);
      res.status(201).json(meme);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid meme data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create meme" });
    }
  });

  // Category routes
  app.get("/api/categories", async (req, res) => {
    try {
      const categories = await storage.getAllCategories();
      res.json(categories);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch categories" });
    }
  });

  // Favorite routes (simplified without user authentication for demo)
  app.get("/api/favorites", async (req, res) => {
    try {
      // For demo purposes, using a default user ID of 1
      const userId = 1;
      const favorites = await storage.getFavoritesByUser(userId);
      res.json(favorites);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch favorites" });
    }
  });

  app.post("/api/favorites", async (req, res) => {
    try {
      const { memeId } = req.body;
      if (!memeId) {
        return res.status(400).json({ message: "Meme ID is required" });
      }
      
      // For demo purposes, using a default user ID of 1
      const userId = 1;
      
      // Check if already favorited
      const isAlreadyFavorite = await storage.isFavorite(userId, memeId);
      if (isAlreadyFavorite) {
        return res.status(400).json({ message: "Meme already in favorites" });
      }
      
      const favorite = await storage.addFavorite({ userId, memeId });
      res.status(201).json(favorite);
    } catch (error) {
      res.status(500).json({ message: "Failed to add favorite" });
    }
  });

  app.delete("/api/favorites/:memeId", async (req, res) => {
    try {
      const memeId = parseInt(req.params.memeId);
      if (isNaN(memeId)) {
        return res.status(400).json({ message: "Invalid meme ID" });
      }
      
      // For demo purposes, using a default user ID of 1
      const userId = 1;
      
      await storage.removeFavorite(userId, memeId);
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to remove favorite" });
    }
  });

  // Image proxy endpoint to bypass CORS for clipboard copying
  app.get("/api/proxy-image", async (req, res) => {
    try {
      const { url } = req.query;
      
      if (!url || typeof url !== 'string') {
        return res.status(400).json({ message: "Image URL is required" });
      }

      // Validate that it's a Tenor URL for security
      if (!url.startsWith('https://media.tenor.com/')) {
        return res.status(400).json({ message: "Only Tenor URLs are allowed" });
      }

      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error(`Failed to fetch image: ${response.status}`);
      }

      // Get the content type from the original response
      const contentType = response.headers.get('content-type') || 'image/gif';
      
      // Set appropriate headers
      res.set({
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=3600', // Cache for 1 hour
        'Access-Control-Allow-Origin': '*',
      });

      // Pipe the image data directly to the response
      const buffer = await response.arrayBuffer();
      res.send(Buffer.from(buffer));
      
    } catch (error) {
      console.error('Image proxy error:', error);
      res.status(500).json({ message: "Failed to fetch image" });
    }
  });

  // Stats endpoint
  app.get("/api/stats", async (req, res) => {
    try {
      const memes = await storage.getAllMemes();
      const categories = await storage.getAllCategories();
      const favorites = await storage.getFavoritesByUser(1); // Demo user
      
      const stats = {
        totalMemes: memes.length,
        categories: categories.length,
        favorites: favorites.length,
        online: Math.floor(Math.random() * 2000) + 1000 // Simulated online users
      };
      
      res.json(stats);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch stats" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
