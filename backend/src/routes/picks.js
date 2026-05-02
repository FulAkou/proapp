import { Router } from 'express';
import { z } from 'zod';
import { db } from '../db/index.js';
import { predictions } from '../db/schema.js';
import { authenticateToken, isAdmin } from '../middleware/auth.js';
import { desc, eq } from 'drizzle-orm';

const router = Router();

const pickSchema = z.object({
  sport: z.enum(['Football', 'Tennis', 'Basketball']),
  championship: z.string().min(1, "Le championnat est requis"),
  team1: z.string().min(1, "L'équipe 1 est requise"),
  team2: z.string().min(1, "L'équipe 2 est requise"),
  score1: z.number().default(0),
  score2: z.number().default(0),
  odds1: z.number().positive("La cote 1 doit être positive"),
  odds2: z.number().positive("La cote 2 doit être positive"),
  date: z.string().min(1, "La date est requise"),
  time: z.string().min(1, "L'heure est requise"),
  probability: z.number().min(0).max(100),
  status: z.enum(['Validé', 'En cours', 'Perdu']).default('En cours'),
});

// Récupérer tous les pronostics
router.get('/', authenticateToken, async (req, res) => {
  try {
    const { sport } = req.query;
    let query = db.select().from(predictions);
    
    if (sport && typeof sport === 'string') {
      query = query.where(eq(predictions.sport, sport));
    }

    const results = await query.orderBy(desc(predictions.id)); // Default order
    res.json(results);
  } catch (error) {
    res.status(500).json({ error: 'Erreur lors de la récupération des pronostics' });
  }
});

// Ajouter un pronostic (Admin uniquement)
router.post('/', authenticateToken, isAdmin, async (req, res) => {
  try {
    const data = pickSchema.parse(req.body);
    
    const [newPrediction] = await db.insert(predictions).values({
      ...data,
      adminId: req.user.id,
      odds1: data.odds1.toString(),
      odds2: data.odds2.toString(),
    }).returning();

    res.status(201).json(newPrediction);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors[0].message });
    }
    res.status(500).json({ error: error.message || 'Erreur lors de l\'ajout du pronostic' });
  }
});

export default router;
