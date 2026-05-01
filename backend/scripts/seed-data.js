import bcrypt from "bcrypt";
import dotenv from "dotenv";
import { db } from "../src/db/index.js";
import { bankrollEntries, predictions, users } from "../src/db/schema.js";

dotenv.config();

const seedData = async () => {
  console.log("🚀 Démarrage du seed complet...");

  try {
    // 1. Seed des Utilisateurs
    const passHash = await bcrypt.hash("Password123!", 10);

    console.log("👥 Création des utilisateurs...");
    const [adminUser] = await db
      .insert(users)
      .values({
        username: "admin_elite",
        email: "admin@smarttip.comm",
        passwordHash: passHash,
        role: "admin",
      })
      .onConflictDoUpdate({
        target: users.email,
        set: { role: "admin" },
      })
      .returning();

    const [user1] = await db
      .insert(users)
      .values({
        username: "lucas_bet",
        email: "lucas@example.com",
        passwordHash: passHash,
        role: "user",
      })
      .onConflictDoNothing()
      .returning();

    const [user2] = await db
      .insert(users)
      .values({
        username: "sophie_tennis",
        email: "sophie@example.com",
        passwordHash: passHash,
        role: "user",
      })
      .onConflictDoNothing()
      .returning();

    // 2. Seed des Pronostics (Picks)
    console.log("🏆 Création des pronostics...");
    const picks = await db
      .insert(predictions)
      .values([
        {
          adminId: adminUser.id,
          sport: "Football",
          eventName: "Real Madrid vs Barcelona",
          startTime: new Date(Date.now() + 86400000), // Demain
          predictionLabel: "Victoire Real Madrid",
          odds: "1.95",
          analysis: "Le Real est en grande forme à domicile cette saison.",
          status: "pending",
        },
        {
          adminId: adminUser.id,
          sport: "NBA",
          eventName: "Lakers vs Warriors",
          startTime: new Date(Date.now() - 3600000), // Il y a 1h
          predictionLabel: "Plus de 220.5 points",
          odds: "1.85",
          analysis: "Deux équipes portées sur l'attaque.",
          status: "won",
        },
        {
          adminId: adminUser.id,
          sport: "Tennis",
          eventName: "Alcaraz vs Sinner",
          startTime: new Date(Date.now() - 172800000), // Il y a 2 jours
          predictionLabel: "Sinner Gagnant",
          odds: "2.10",
          analysis: "Sinner a l'avantage psychologique sur dur.",
          status: "lost",
        },
        {
          adminId: adminUser.id,
          sport: "Football",
          eventName: "PSG vs Marseille",
          startTime: new Date(Date.now() + 172800000), // Dans 2 jours
          predictionLabel: "Mbappé Buteur",
          odds: "1.70",
          analysis: "Mbappé marque toujours lors des Classicos.",
          status: "pending",
        },
      ])
      .returning();

    // 3. Seed de la Bankroll (pour les utilisateurs existants)
    if (user1 && picks.length > 0) {
      console.log("💰 Création des entrées bankroll...");
      await db.insert(bankrollEntries).values([
        {
          userId: user1.id,
          predictionId: picks[1].id,
          sport: "NBA",
          stake: "100.00",
          odds: "1.85",
          result: "won",
          profitLoss: "85.00",
        },
        {
          userId: user1.id,
          predictionId: picks[2].id,
          sport: "Tennis",
          stake: "50.00",
          odds: "2.10",
          result: "lost",
          profitLoss: "-50.00",
        },
      ]);
    }

    console.log("✅ Seed terminé avec succès !");
  } catch (error) {
    console.error("❌ Erreur lors du seed :", error);
  } finally {
    process.exit();
  }
};

seedData();
