import { pgTable, text, serial, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const memes = pgTable("memes", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  filename: text("filename").notNull(),
  imageUrl: text("image_url").notNull(),
  category: text("category").notNull(),
  rating: integer("rating").notNull().default(0), // 1-5 stars
  size: text("size").notNull(), // file size as string like "1337KB"
  tags: text("tags").array().notNull().default([]),
  viewCount: integer("view_count").notNull().default(0),
  isActive: boolean("is_active").notNull().default(true),
});

export const favorites = pgTable("favorites", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id),
  memeId: integer("meme_id").references(() => memes.id),
});

export const categories = pgTable("categories", {
  id: serial("id").primaryKey(),
  name: text("name").notNull().unique(),
  count: integer("count").notNull().default(0),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertMemeSchema = createInsertSchema(memes).omit({
  id: true,
  viewCount: true,
});

export const insertFavoriteSchema = createInsertSchema(favorites).omit({
  id: true,
});

export const insertCategorySchema = createInsertSchema(categories).omit({
  id: true,
  count: true,
});

export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type Meme = typeof memes.$inferSelect;
export type InsertMeme = z.infer<typeof insertMemeSchema>;
export type Favorite = typeof favorites.$inferSelect;
export type InsertFavorite = z.infer<typeof insertFavoriteSchema>;
export type Category = typeof categories.$inferSelect;
export type InsertCategory = z.infer<typeof insertCategorySchema>;

export interface Stats {
  totalMemes: number;
  categories: number;
  favorites: number;
  online: number;
}

// Extended meme interface for Tenor GIFs with dimensions
export interface TenorMeme extends Omit<Meme, 'id'> {
  id: string; // Tenor IDs are strings
  width: number;
  height: number;
  aspectRatio: number;
  created: string;
}
