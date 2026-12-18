import { pgTable, text, serial, integer, boolean, timestamp, real } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { users } from "./models/auth";
import { relations } from "drizzle-orm";

export * from "./models/auth";

export const specialists = pgTable("specialists", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull().references(() => users.id),
  name: text("name").notNull().default("Water Specialist"),
  county: text("county").notNull().default("Not specified"),
  qualifications: text("qualifications").notNull(),
  services: text("services").notNull().default("Water testing and treatment"),
  address: text("address").notNull(),
  contact: text("contact").notNull(),
  latitude: real("latitude"),
  longitude: real("longitude"),
  isVerified: boolean("is_verified").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const waterTests = pgTable("water_tests", {
  id: serial("id").primaryKey(),
  userId: text("user_id").references(() => users.id), // Optional, can be anonymous
  temperature: real("temperature").notNull(),
  ph: real("ph").notNull(),
  turbidity: real("turbidity").notNull(),
  conductivity: real("conductivity").notNull(),
  totalDissolvedSolids: real("total_dissolved_solids").notNull(),
  dissolvedOxygen: real("dissolved_oxygen").notNull(),
  chlorine: real("chlorine").notNull(),
  isSafe: boolean("is_safe").notNull(),
  analysis: text("analysis").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Relations
export const specialistsRelations = relations(specialists, ({ one }) => ({
  user: one(users, {
    fields: [specialists.userId],
    references: [users.id],
  }),
}));

export const waterTestsRelations = relations(waterTests, ({ one }) => ({
  user: one(users, {
    fields: [waterTests.userId],
    references: [users.id],
  }),
}));

// Schemas
export const insertSpecialistSchema = createInsertSchema(specialists).omit({ id: true, createdAt: true, isVerified: true });
export const insertWaterTestSchema = createInsertSchema(waterTests).omit({ id: true, createdAt: true });

// Types
export type Specialist = typeof specialists.$inferSelect;
export type InsertSpecialist = z.infer<typeof insertSpecialistSchema>;
export type WaterTest = typeof waterTests.$inferSelect;
export type InsertWaterTest = z.infer<typeof insertWaterTestSchema>;
