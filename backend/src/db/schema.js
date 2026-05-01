import { pgTable, uuid, text, boolean, decimal, timestamp } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: uuid("id").defaultRandom().primaryKey(),
  username: text("username").unique().notNull(),
  email: text("email").unique().notNull(),
  passwordHash: text("password_hash").notNull(),
  role: text("role").default("user").notNull(), // admin or user
  isBanned: boolean("is_banned").default(false).notNull(),
});

export const predictions = pgTable("predictions", {
  id: uuid("id").defaultRandom().primaryKey(),
  adminId: uuid("admin_id").references(() => users.id).notNull(),
  sport: text("sport").notNull(), // Football, NBA, Tennis
  eventName: text("event_name").notNull(),
  startTime: timestamp("start_time").notNull(),
  predictionLabel: text("prediction_label").notNull(),
  odds: decimal("odds").notNull(),
  analysis: text("analysis"),
  status: text("status").default("pending").notNull(), // pending, won, lost, void
});

export const bankrollEntries = pgTable("bankroll_entries", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").references(() => users.id).notNull(),
  predictionId: uuid("prediction_id").references(() => predictions.id),
  sport: text("sport").notNull(),
  stake: decimal("stake").notNull(),
  odds: decimal("odds").notNull(),
  result: text("result").notNull(), // pending, won, lost, void
  profitLoss: decimal("profit_loss"),
});
