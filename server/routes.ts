import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertMemeSchema, insertFavoriteSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Meme routes
  app.get("/api/memes", async (req, res) => {
    try {
      const memes = await storage.getAllMemes();
      res.json(memes);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch memes" });
    }
  });

  app.get("/api/memes/search", async (req, res) => {
    try {
      const query = req.query.q as string;
      if (!query) {
        return res.status(400).json({ message: "Search query is required" });
      }
      const memes = await storage.searchMemes(query);
      res.json(memes);
    } catch (error) {
      res.status(500).json({ message: "Failed to search memes" });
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
      const meme = await storage.getRandomMeme();
      if (!meme) {
        return res.status(404).json({ message: "No memes available" });
      }
      res.json(meme);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch random meme" });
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
