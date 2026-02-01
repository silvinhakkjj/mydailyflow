import { db } from "./db";
import { leads, type InsertLead } from "@shared/schema";

export interface IStorage {
  createLead(lead: InsertLead): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async createLead(lead: InsertLead): Promise<void> {
    await db.insert(leads).values(lead);
  }
}

export const storage = new DatabaseStorage();
