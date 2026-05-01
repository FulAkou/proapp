import bcrypt from "bcrypt";
import dotenv from "dotenv";
import { eq } from "drizzle-orm";
import { db } from "../src/db/index.js";
import { users } from "../src/db/schema.js";

dotenv.config();

const seedAdmin = async () => {
  const email = process.env.ADMIN_EMAIL || "admin@smarttip.com";
  const password = process.env.ADMIN_PASSWORD || "Admin123!";
  const username = "admin";

  console.log(`🚀 Démarrage du seed pour l'administrateur : ${email}...`);

  try {
    // Vérifier si l'utilisateur existe déjà
    const existingUser = await db
      .select()
      .from(users)
      .where(eq(users.email, email));

    if (existingUser.length > 0) {
      console.log("⚠️ L'administrateur existe déjà. Mise à jour du rôle...");
      await db
        .update(users)
        .set({ role: "admin" })
        .where(eq(users.email, email));
      console.log("✅ Rôle mis à jour avec succès.");
      return;
    }

    // Hasher le mot de passe
    const passwordHash = await bcrypt.hash(password, 10);

    // Insérer l'admin
    await db.insert(users).values({
      username,
      email,
      passwordHash,
      role: "admin",
      isBanned: false,
    });

    console.log("✅ Administrateur créé avec succès !");
    console.log(`📧 Email : ${email}`);
    console.log(`🔑 Password : ${password}`);
  } catch (error) {
    console.error("❌ Erreur lors du seed :", error);
  } finally {
    process.exit();
  }
};

seedAdmin();
