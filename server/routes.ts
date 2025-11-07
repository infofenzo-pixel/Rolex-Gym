import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { contactRoutes } from "./contact";

export async function registerRoutes(app: Express): Promise<Server> {
  // Register API routes
  app.use("/api/contact", contactRoutes);

  const httpServer = createServer(app);

  return httpServer;
}
