import { waitlist, type InsertWaitlist, type Waitlist } from "@shared/schema";
import { db } from "./db";

export interface IStorage {
  createWaitlistEntry(entry: InsertWaitlist): Promise<Waitlist>;
}

export class DatabaseStorage implements IStorage {
  async createWaitlistEntry(entry: InsertWaitlist): Promise<Waitlist> {
    const [result] = await db.insert(waitlist).values(entry).returning();
    return result;
  }
}

export const storage = new DatabaseStorage();