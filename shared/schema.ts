import { pgTable, text, serial, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// === TABLE DEFINITIONS ===
export const waitlist = pgTable("waitlist", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  name: text("name"),
  createdAt: timestamp("created_at").defaultNow(),
});

// === BASE SCHEMAS ===
export const insertWaitlistSchema = createInsertSchema(waitlist).omit({ id: true, createdAt: true }).extend({
  email: z.string().email("Please enter a valid email address"),
});

// === EXPLICIT API CONTRACT TYPES ===
export type Waitlist = typeof waitlist.$inferSelect;
export type InsertWaitlist = z.infer<typeof insertWaitlistSchema>;

// Request types
export type JoinWaitlistRequest = InsertWaitlist;

// Response types
export type WaitlistResponse = Waitlist;
