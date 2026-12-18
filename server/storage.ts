import { db } from "./db";
import { eq, desc } from "drizzle-orm";
import {
  users, specialists, waterTests,
  type User, type UpsertUser,
  type Specialist, type InsertSpecialist,
  type WaterTest, type InsertWaterTest
} from "@shared/schema";
import { authStorage } from "./replit_integrations/auth/storage";

export interface IStorage {
  // Specialists
  getSpecialists(): Promise<Specialist[]>;
  getSpecialist(id: number): Promise<Specialist | undefined>;
  createSpecialist(specialist: InsertSpecialist): Promise<Specialist>;

  // Water Tests
  getWaterTests(): Promise<WaterTest[]>;
  getWaterTest(id: number): Promise<WaterTest | undefined>;
  createWaterTest(test: InsertWaterTest): Promise<WaterTest>;

  // Replit Auth
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
}

export class DatabaseStorage implements IStorage {
  // Replit Auth methods
  async getUser(id: string): Promise<User | undefined> {
    return authStorage.getUser(id);
  }

  async upsertUser(user: UpsertUser): Promise<User> {
    return authStorage.upsertUser(user);
  }

  // Specialist methods
  async getSpecialists(): Promise<Specialist[]> {
    return db.select().from(specialists);
  }

  async getSpecialist(id: number): Promise<Specialist | undefined> {
    const [specialist] = await db.select().from(specialists).where(eq(specialists.id, id));
    return specialist;
  }

  async createSpecialist(specialist: InsertSpecialist): Promise<Specialist> {
    const [created] = await db.insert(specialists).values(specialist).returning();
    return created;
  }

  // Water Test methods
  async getWaterTests(): Promise<WaterTest[]> {
    return db.select().from(waterTests).orderBy(desc(waterTests.createdAt));
  }

  async getWaterTest(id: number): Promise<WaterTest | undefined> {
    const [test] = await db.select().from(waterTests).where(eq(waterTests.id, id));
    return test;
  }

  async createWaterTest(test: InsertWaterTest): Promise<WaterTest> {
    const [created] = await db.insert(waterTests).values(test).returning();
    return created;
  }
}

export const storage = new DatabaseStorage();
