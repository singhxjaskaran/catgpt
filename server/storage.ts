import { users, memes, favorites, categories, type User, type InsertUser, type Meme, type InsertMeme, type Favorite, type InsertFavorite, type Category, type InsertCategory } from "@shared/schema";

export interface IStorage {
  // User methods
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Meme methods
  getMeme(id: number): Promise<Meme | undefined>;
  getAllMemes(): Promise<Meme[]>;
  searchMemes(query: string): Promise<Meme[]>;
  getMemesByCategory(category: string): Promise<Meme[]>;
  getRandomMeme(): Promise<Meme | undefined>;
  createMeme(meme: InsertMeme): Promise<Meme>;
  incrementViewCount(id: number): Promise<void>;

  // Favorite methods
  getFavoritesByUser(userId: number): Promise<Meme[]>;
  addFavorite(favorite: InsertFavorite): Promise<Favorite>;
  removeFavorite(userId: number, memeId: number): Promise<void>;
  isFavorite(userId: number, memeId: number): Promise<boolean>;

  // Category methods
  getAllCategories(): Promise<Category[]>;
  createCategory(category: InsertCategory): Promise<Category>;
  updateCategoryCount(name: string, count: number): Promise<void>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private memes: Map<number, Meme>;
  private favorites: Map<number, Favorite>;
  private categories: Map<number, Category>;
  private currentUserId: number;
  private currentMemeId: number;
  private currentFavoriteId: number;
  private currentCategoryId: number;

  constructor() {
    this.users = new Map();
    this.memes = new Map();
    this.favorites = new Map();
    this.categories = new Map();
    this.currentUserId = 1;
    this.currentMemeId = 1;
    this.currentFavoriteId = 1;
    this.currentCategoryId = 1;

    // Initialize with sample cat memes
    this.initializeSampleData();
  }

  private initializeSampleData() {
    // Create categories
    const sampleCategories = [
      { name: "GRUMPY", count: 1234 },
      { name: "KEYBOARD", count: 987 },
      { name: "LASER", count: 2456 },
      { name: "CEILING", count: 654 },
      { name: "NYAN", count: 3210 },
      { name: "DERP", count: 1876 },
      { name: "EPIC", count: 5432 },
      { name: "FAIL", count: 2109 }
    ];

    sampleCategories.forEach(cat => {
      const category: Category = { id: this.currentCategoryId++, ...cat };
      this.categories.set(category.id, category);
    });

    // Create sample memes
    const sampleMemes = [
      {
        title: "CONFUSED_CAT.JPG",
        filename: "confused_cat.jpg",
        imageUrl: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        category: "DERP",
        rating: 4,
        size: "1337KB",
        tags: ["confused", "computer", "derp"],
        viewCount: 2341,
        isActive: true
      },
      {
        title: "MATRIX_CAT.JPG",
        filename: "matrix_cat.jpg",
        imageUrl: "https://images.unsplash.com/photo-1596854407944-bf87f6fdd49e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        category: "EPIC",
        rating: 5,
        size: "2048KB",
        tags: ["matrix", "green", "eyes", "epic"],
        viewCount: 4521,
        isActive: true
      },
      {
        title: "KEYBOARD_CAT.JPG",
        filename: "keyboard_cat.jpg",
        imageUrl: "https://images.unsplash.com/photo-1548247416-ec66f4900b2e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        category: "KEYBOARD",
        rating: 3,
        size: "1024KB",
        tags: ["keyboard", "typing", "work"],
        viewCount: 1823,
        isActive: true
      },
      {
        title: "GENIUS_CAT.JPG",
        filename: "genius_cat.jpg",
        imageUrl: "https://images.unsplash.com/photo-1592194996308-7b43878e84a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        category: "EPIC",
        rating: 4,
        size: "1512KB",
        tags: ["smart", "genius", "white"],
        viewCount: 3234,
        isActive: true
      },
      {
        title: "MAJESTIC_CAT.JPG",
        filename: "majestic_cat.jpg",
        imageUrl: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        category: "EPIC",
        rating: 5,
        size: "2547KB",
        tags: ["majestic", "maine_coon", "fur"],
        viewCount: 5432,
        isActive: true
      },
      {
        title: "CURIOUS_KITTEN.JPG",
        filename: "curious_kitten.jpg",
        imageUrl: "https://images.unsplash.com/photo-1561948955-570b270e7c36?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        category: "LASER",
        rating: 4,
        size: "987KB",
        tags: ["kitten", "curious", "eyes"],
        viewCount: 2876,
        isActive: true
      },
      {
        title: "SLEEPY_CAT.JPG",
        filename: "sleepy_cat.jpg",
        imageUrl: "https://images.unsplash.com/photo-1478098711619-5ab0b478d6e6?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        category: "FAIL",
        rating: 3,
        size: "1234KB",
        tags: ["sleep", "lazy", "ball"],
        viewCount: 1654,
        isActive: true
      },
      {
        title: "COOL_CAT.JPG",
        filename: "cool_cat.jpg",
        imageUrl: "https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        category: "EPIC",
        rating: 5,
        size: "1776KB",
        tags: ["cool", "portrait", "awesome"],
        viewCount: 6789,
        isActive: true
      }
    ];

    sampleMemes.forEach(meme => {
      const newMeme: Meme = { id: this.currentMemeId++, ...meme };
      this.memes.set(newMeme.id, newMeme);
    });
  }

  // User methods
  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentUserId++;
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Meme methods
  async getMeme(id: number): Promise<Meme | undefined> {
    return this.memes.get(id);
  }

  async getAllMemes(): Promise<Meme[]> {
    return Array.from(this.memes.values()).filter(meme => meme.isActive);
  }

  async searchMemes(query: string): Promise<Meme[]> {
    const searchTerm = query.toLowerCase();
    return Array.from(this.memes.values()).filter(meme => 
      meme.isActive && (
        meme.title.toLowerCase().includes(searchTerm) ||
        meme.category.toLowerCase().includes(searchTerm) ||
        meme.tags.some(tag => tag.toLowerCase().includes(searchTerm))
      )
    );
  }

  async getMemesByCategory(category: string): Promise<Meme[]> {
    return Array.from(this.memes.values()).filter(meme => 
      meme.isActive && meme.category.toLowerCase() === category.toLowerCase()
    );
  }

  async getRandomMeme(): Promise<Meme | undefined> {
    const activeMemes = Array.from(this.memes.values()).filter(meme => meme.isActive);
    if (activeMemes.length === 0) return undefined;
    const randomIndex = Math.floor(Math.random() * activeMemes.length);
    return activeMemes[randomIndex];
  }

  async createMeme(insertMeme: InsertMeme): Promise<Meme> {
    const id = this.currentMemeId++;
    const meme: Meme = { 
      ...insertMeme, 
      id, 
      viewCount: 0,
      rating: insertMeme.rating ?? 0,
      tags: insertMeme.tags ?? [],
      isActive: insertMeme.isActive ?? true
    };
    this.memes.set(id, meme);
    return meme;
  }

  async incrementViewCount(id: number): Promise<void> {
    const meme = this.memes.get(id);
    if (meme) {
      meme.viewCount++;
      this.memes.set(id, meme);
    }
  }

  // Favorite methods
  async getFavoritesByUser(userId: number): Promise<Meme[]> {
    const userFavorites = Array.from(this.favorites.values()).filter(fav => fav.userId === userId);
    const memes: Meme[] = [];
    for (const favorite of userFavorites) {
      const meme = this.memes.get(favorite.memeId!);
      if (meme && meme.isActive) {
        memes.push(meme);
      }
    }
    return memes;
  }

  async addFavorite(insertFavorite: InsertFavorite): Promise<Favorite> {
    const id = this.currentFavoriteId++;
    const favorite: Favorite = { 
      ...insertFavorite, 
      id,
      userId: insertFavorite.userId ?? null,
      memeId: insertFavorite.memeId ?? null
    };
    this.favorites.set(id, favorite);
    return favorite;
  }

  async removeFavorite(userId: number, memeId: number): Promise<void> {
    const favoriteToRemove = Array.from(this.favorites.entries()).find(([_, fav]) => 
      fav.userId === userId && fav.memeId === memeId
    );
    if (favoriteToRemove) {
      this.favorites.delete(favoriteToRemove[0]);
    }
  }

  async isFavorite(userId: number, memeId: number): Promise<boolean> {
    return Array.from(this.favorites.values()).some(fav => 
      fav.userId === userId && fav.memeId === memeId
    );
  }

  // Category methods
  async getAllCategories(): Promise<Category[]> {
    return Array.from(this.categories.values());
  }

  async createCategory(insertCategory: InsertCategory): Promise<Category> {
    const id = this.currentCategoryId++;
    const category: Category = { ...insertCategory, id, count: 0 };
    this.categories.set(id, category);
    return category;
  }

  async updateCategoryCount(name: string, count: number): Promise<void> {
    const category = Array.from(this.categories.values()).find(cat => cat.name === name);
    if (category) {
      category.count = count;
      this.categories.set(category.id, category);
    }
  }
}

export const storage = new MemStorage();
