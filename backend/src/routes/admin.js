import { Router } from 'express';
import { db } from '../db/index.js';
import { users } from '../db/schema.js';
import { authenticateToken, isAdmin } from '../middleware/auth.js';
import { eq } from 'drizzle-orm';
import { z } from 'zod';

const router = Router();

const banSchema = z.object({
  isBanned: z.boolean(),
});

// Bannir / Débannir un utilisateur
router.patch('/users/:id/ban', authenticateToken, isAdmin, async (req, res) => {
  try {
    const userId = req.params.id;
    const { isBanned } = banSchema.parse(req.body);

    const [updatedUser] = await db.update(users)
      .set({ isBanned })
      .where(eq(users.id, userId))
      .returning({
        id: users.id,
        username: users.username,
        email: users.email,
        isBanned: users.isBanned
      });

    if (!updatedUser) {
      return res.status(404).json({ error: 'Utilisateur introuvable' });
    }

    res.json(updatedUser);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors[0].message });
    }
    res.status(500).json({ error: 'Erreur lors de la modification de l\'utilisateur' });
  }
});

export default router;
