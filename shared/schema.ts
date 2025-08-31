import { sql } from "drizzle-orm";
import { pgTable, text, varchar, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const products = pgTable("products", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description"),
  price: text("price").notNull(),
  umf: text("umf"),
  mgo: text("mgo"),
  rating: text("rating"),
  reviewCount: text("review_count"),
  images: jsonb("images").$type<string[]>(),
});

export const checkboxFilters = pgTable("checkbox_filters", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  parentId: varchar("parent_id"),
  isCategory: boolean("is_category").default(false),
  checked: boolean("checked").default(false),
  indeterminate: boolean("indeterminate").default(false),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertProductSchema = createInsertSchema(products).omit({
  id: true,
});

export const insertCheckboxFilterSchema = createInsertSchema(checkboxFilters).omit({
  id: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type Product = typeof products.$inferSelect;
export type InsertProduct = z.infer<typeof insertProductSchema>;
export type CheckboxFilter = typeof checkboxFilters.$inferSelect;
export type InsertCheckboxFilter = z.infer<typeof insertCheckboxFilterSchema>;
