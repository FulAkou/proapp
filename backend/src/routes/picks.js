import { Router } from 'express';
import { z } from 'zod';
import { db } from '../db/index.js';
import { predictions } from '../db/schema.js';
import { authenticateToken, isAdmin } from '../middleware/auth.js';
import { desc, eq } from 'drizzle-orm';

const router = Router();

const pickSchema = z.object({
  sport: z.enum(['Football', 'NBA', 'Tennis']),
  eventName: z.string().min(1, "L'événement est requis"),
  startTime: z.string().datetime(),
  predictionLabel: z.string().min(1, "La prédiction est requise"),
  odds: z.number().positive("La cote doit être positive"),
  analysis: z.string().optional(),
});

// Récupérer tous les pronostics
router.get('/', authenticateToken, async (req, res) => {
  try {
    const { sport } = req.query;
    let query = db.select().from(predictions);
    
    if (sport && typeof sport === 'string') {
      query = query.where(eq(predictions.sport, sport));
    }

    const results = await query.orderBy(desc(predictions.startTime));
    res.json(results);
  } catch (error) {
    res.status(500).json({ error: 'Erreur lors de la récupération des pronostics' });
  }
});

// Ajouter un pronostic (Admin uniquement)
router.post('/', authenticateToken, isAdmin, async (req, res) => {
  try {
    const data = pickSchema.parse(req.body);
    
    const [newPick] = await db.insert(predictions).values({
      ...data,
      adminId: req.user.id,
      startTime: new Date(data.startTime),
      odds: data.odds.toString(),
      status: 'pending'
    }).returning();

    res.status(201).json(newPick);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors[0].message });
    }
    res.status(500).json({ error: 'Erreur lors de la création du pronostic' });
  }
});

export default router;
