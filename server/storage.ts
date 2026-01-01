import { scenes, type Scene, type InsertScene } from "@shared/schema";
import { db } from "./db";
import { eq, and, desc } from "drizzle-orm";

export interface IStorage {
  // Scene operations
  getUserScenes(userId: string): Promise<Scene[]>;
  getScene(id: string): Promise<Scene | undefined>;
  createScene(scene: InsertScene): Promise<Scene>;
  updateScene(id: string, updates: Partial<InsertScene>): Promise<Scene>;
  deleteScene(id: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getUserScenes(userId: string): Promise<Scene[]> {
    return db
      .select()
      .from(scenes)
      .where(eq(scenes.userId, userId))
      .orderBy(desc(scenes.updatedAt));
  }

  async getScene(id: string): Promise<Scene | undefined> {
    const [scene] = await db.select().from(scenes).where(eq(scenes.id, id));
    return scene;
  }

  async createScene(insertScene: InsertScene): Promise<Scene> {
    const [scene] = await db.insert(scenes).values(insertScene).returning();
    return scene;
  }

  async updateScene(id: string, updates: Partial<InsertScene>): Promise<Scene> {
    const [scene] = await db
      .update(scenes)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(scenes.id, id))
      .returning();
    return scene;
  }

  async deleteScene(id: string): Promise<void> {
    await db.delete(scenes).where(eq(scenes.id, id));
  }
}

export const storage = new DatabaseStorage();
