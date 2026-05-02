import { pgTable, uuid, text, boolean, decimal, timestamp, integer } from "drizzle-orm/pg-core";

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
  sport: text("sport").notNull(), // Football, Tennis, Basketball
  championship: text("championship").notNull(),
  team1: text("team_1").notNull(),
  team2: text("team_2").notNull(),
  score1: integer("score_1").default(0).notNull(),
  score2: integer("score_2").default(0).notNull(),
  odds1: decimal("odds_1").notNull(),
  odds2: decimal("odds_2").notNull(),
  date: text("date").notNull(),
  time: text("time").notNull(),
  probability: integer("probability").notNull(),
  status: text("status").default("En cours").notNull(), // Validé, En cours, Perdu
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
