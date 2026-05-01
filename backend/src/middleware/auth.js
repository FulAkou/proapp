import { eq } from "drizzle-orm";
import jwt from "jsonwebtoken";
import { db } from "../db/index.js";
import { users } from "../db/schema.js";

export const authenticateToken = async (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ error: "Token manquant" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "secret_key");
    req.user = decoded;

    // Check if user is banned
    const [userRecord] = await db
      .select()
      .from(users)
      .where(eq(users.id, decoded.id));
    if (!userRecord || userRecord.isBanned) {
      return res
        .status(403)
        .json({ error: "Utilisateur introuvable ou banni" });
    }

    next();
  } catch (error) {
    return res.status(403).json({ error: "Token invalide" });
  }
};

export const isAdmin = (req, res, next) => {
  if (req.user?.role !== "admin") {
    return res
      .status(403)
      .json({ error: "Accès refusé. Réservé aux administrateurs." });
  }
  next();
};
