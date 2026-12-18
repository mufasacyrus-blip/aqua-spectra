import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { db } from "./db";
import { specialists as specialistsTable, users } from "@shared/schema";
import { getDemoSpecialists } from "./demo-specialists";
import { setupAuth, registerAuthRoutes } from "./replit_integrations/auth";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Setup Replit Auth first
  await setupAuth(app);
  registerAuthRoutes(app);

  // Specialists Routes
  app.get(api.specialists.list.path, async (req, res) => {
    const specialists = await storage.getSpecialists();
    res.json(specialists);
  });

  app.get(api.specialists.get.path, async (req, res) => {
    const specialist = await storage.getSpecialist(Number(req.params.id));
    if (!specialist) {
      return res.status(404).json({ message: "Specialist not found" });
    }
    res.json(specialist);
  });

  app.post(api.specialists.create.path, async (req, res) => {
    try {
      const input = api.specialists.create.input.parse(req.body);
      const specialist = await storage.createSpecialist(input);
      res.status(201).json(specialist);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Validation failed", errors: error.errors });
      } else {
        res.status(500).json({ message: "Internal server error" });
      }
    }
  });

  // Water Tests Routes
  app.get(api.waterTests.list.path, async (req, res) => {
    const tests = await storage.getWaterTests();
    res.json(tests);
  });

  app.get(api.waterTests.get.path, async (req, res) => {
    const test = await storage.getWaterTest(Number(req.params.id));
    if (!test) {
      return res.status(404).json({ message: "Water test not found" });
    }
    res.json(test);
  });

  app.post(api.waterTests.create.path, async (req, res) => {
    try {
      const input = api.waterTests.create.input.parse(req.body);
      const test = await storage.createWaterTest(input);
      res.status(201).json(test);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Validation failed", errors: error.errors });
      } else {
        res.status(500).json({ message: "Internal server error" });
      }
    }
  });

  // Seed Data
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const specialists = await storage.getSpecialists();
  if (specialists.length === 0) {
    const demoSpecialists = getDemoSpecialists();
    await db.insert(users).values(
      demoSpecialists.map((specialist) => ({
        id: specialist.userId,
        email: `${specialist.userId}@demo.aquasafe.local`,
        firstName: specialist.name.split(" - ")[0],
        lastName: specialist.county,
      })),
    ).onConflictDoNothing();
    await db.insert(specialistsTable).values(demoSpecialists);
    
    // Seed Water Tests
    await storage.createWaterTest({
      userId: null,
      temperature: 24.5,
      ph: 7.2,
      turbidity: 2.1,
      conductivity: 450,
      totalDissolvedSolids: 290,
      dissolvedOxygen: 7.8,
      chlorine: 0.6,
      isSafe: true,
      analysis: "Water is within safe limits. No treatment necessary.",
    });

    await storage.createWaterTest({
      userId: null,
      temperature: 26.0,
      ph: 8.5,
      turbidity: 5.5,
      conductivity: 600,
      totalDissolvedSolids: 720,
      dissolvedOxygen: 3.2,
      chlorine: 0.05,
      isSafe: false,
      analysis: "High turbidity and pH levels. Dissolved oxygen is low, chlorine residual is below the recommended range, and dissolved solids are elevated. Recommended treatment: Filtration, pH adjustment, and safe chlorination.",
    });
  }
}
