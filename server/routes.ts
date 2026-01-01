import type { Express } from "express";
import { createServer, type Server } from "http";
import { setupAuth, registerAuthRoutes, isAuthenticated } from "./replit_integrations/auth";
import { storage } from "./storage";
import { insertSceneSchema } from "@shared/schema";
import { fromError } from "zod-validation-error";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Setup authentication (must be before other routes)
  await setupAuth(app);
  registerAuthRoutes(app);

  // Scene routes
  
  // Get all scenes for current user
  app.get("/api/scenes", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const scenes = await storage.getUserScenes(userId);
      res.json(scenes);
    } catch (error) {
      console.error("Error fetching scenes:", error);
      res.status(500).json({ message: "Failed to fetch scenes" });
    }
  });

  // Get a specific scene
  app.get("/api/scenes/:id", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const scene = await storage.getScene(req.params.id);
      
      if (!scene) {
        return res.status(404).json({ message: "Scene not found" });
      }
      
      // Ensure user owns this scene
      if (scene.userId !== userId) {
        return res.status(403).json({ message: "Forbidden" });
      }
      
      res.json(scene);
    } catch (error) {
      console.error("Error fetching scene:", error);
      res.status(500).json({ message: "Failed to fetch scene" });
    }
  });

  // Create a new scene
  app.post("/api/scenes", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const validation = insertSceneSchema.safeParse({
        ...req.body,
        userId,
      });

      if (!validation.success) {
        return res.status(400).json({ 
          message: fromError(validation.error).toString() 
        });
      }

      const scene = await storage.createScene(validation.data);
      res.status(201).json(scene);
    } catch (error) {
      console.error("Error creating scene:", error);
      res.status(500).json({ message: "Failed to create scene" });
    }
  });

  // Update a scene
  app.patch("/api/scenes/:id", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const scene = await storage.getScene(req.params.id);
      
      if (!scene) {
        return res.status(404).json({ message: "Scene not found" });
      }
      
      if (scene.userId !== userId) {
        return res.status(403).json({ message: "Forbidden" });
      }

      const updatedScene = await storage.updateScene(req.params.id, {
        name: req.body.name,
        data: req.body.data,
      });

      res.json(updatedScene);
    } catch (error) {
      console.error("Error updating scene:", error);
      res.status(500).json({ message: "Failed to update scene" });
    }
  });

  // Delete a scene
  app.delete("/api/scenes/:id", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const scene = await storage.getScene(req.params.id);
      
      if (!scene) {
        return res.status(404).json({ message: "Scene not found" });
      }
      
      if (scene.userId !== userId) {
        return res.status(403).json({ message: "Forbidden" });
      }

      await storage.deleteScene(req.params.id);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting scene:", error);
      res.status(500).json({ message: "Failed to delete scene" });
    }
  });

  return httpServer;
}
