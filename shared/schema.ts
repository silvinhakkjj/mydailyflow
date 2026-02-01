import { pgTable, text, serial, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// We'll track leads/clicks for analytics if needed, though most tracking is GTM based
export const leads = pgTable("leads", {
  id: serial("id").primaryKey(),
  email: text("email"),
  source: text("source"), // e.g., 'checkout_click', 'newsletter'
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertLeadSchema = createInsertSchema(leads).omit({ id: true, createdAt: true });

export type Lead = typeof leads.$inferSelect;
export type InsertLead = z.infer<typeof insertLeadSchema>;
