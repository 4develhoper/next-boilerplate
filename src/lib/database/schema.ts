import { sqliteTable, int, text } from "drizzle-orm/sqlite-core";
import { relations } from "drizzle-orm";

// ─────────────────────────────────────────────
// TABLE : users
// ─────────────────────────────────────────────
export const usersTable = sqliteTable("users", {
  id: int("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  phone: text("phone").unique(),
  email: text("email").unique(),
  password_hash: text("password_hash"),
  google_id: text("google_id").unique(),
  role: text("role", { enum: ["admin", "user"] }).notNull().default("user"),
  created_at: int("created_at", { mode: "timestamp_ms" }).$defaultFn(() => new Date()).notNull(),
  deleted_at: int("deleted_at", { mode: "timestamp_ms" }),
  disabled_at: int("disabled_at", { mode: "timestamp_ms" }),
});

// ─────────────────────────────────────────────
// TABLE : configuration (JSON par utilisateur)
// ─────────────────────────────────────────────
export const configurationTable = sqliteTable("configuration", {
  id: int("id").primaryKey({ autoIncrement: true }),
  user_id: int("user_id").notNull().references(() => usersTable.id),
  config: text("config", { mode: "json" }).notNull(),
  updated_at: int("updated_at", { mode: "timestamp_ms" }).$defaultFn(() => new Date()).notNull(),
});

// ─────────────────────────────────────────────
// RELATIONS
// ─────────────────────────────────────────────
export const usersRelations = relations(usersTable, ({ many }) => ({
  configurations: many(configurationTable),
}));

export const configurationRelations = relations(configurationTable, ({ one }) => ({
  user: one(usersTable, {
    fields: [configurationTable.user_id],
    references: [usersTable.id],
  }),
}));

// ─────────────────────────────────────────────
// TYPES INFÉRÉS TypeScript
// ─────────────────────────────────────────────
export type TUser = typeof usersTable.$inferSelect;
export type TNewUser = typeof usersTable.$inferInsert;

export type TConfiguration = typeof configurationTable.$inferSelect;
export type TNewConfiguration = typeof configurationTable.$inferInsert;
