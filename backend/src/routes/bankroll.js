import { Router } from 'express';
import { z } from 'zod';
import { db } from '../db/index.js';
import { bankrollEntries } from '../db/schema.js';
import { authenticateToken } from '../middleware/auth.js';
import { eq, sum, sql } from 'drizzle-orm';

const router = Router();

const bankrollSchema = z.object({
  predictionId: z.string().uuid().optional(),
  sport: z.string().min(1),
  stake: z.number().positive(),
  odds: z.number().positive(),
  result: z.enum(['pending', 'won', 'lost', 'void']).default('pending'),
});

// Ajouter une entrée de bankroll
router.post('/', authenticateToken, async (req, res) => {
  try {
    const data = bankrollSchema.parse(req.body);
    
    let profitLoss = null;
    if (data.result === 'won') {
      profitLoss = (data.stake * data.odds) - data.stake;
    } else if (data.result === 'lost') {
      profitLoss = -data.stake;
    } else if (data.result === 'void') {
      profitLoss = 0;
    }

    const [newEntry] = await db.insert(bankrollEntries).values({
      ...data,
      userId: req.user.id,
      stake: data.stake.toString(),
      odds: data.odds.toString(),
      profitLoss: profitLoss ? profitLoss.toString() : null,
    }).returning();

    res.status(201).json(newEntry);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors[0].message });
    }
    res.status(500).json({ error: 'Erreur lors de la création de l\'entrée bankroll' });
  }
});

// Récupérer les statistiques de l'utilisateur
router.get('/stats', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;
    
    // On calcule le profit total, le total misé
    const stats = await db.select({
      totalProfit: sum(bankrollEntries.profitLoss),
      totalStaked: sum(bankrollEntries.stake),
      totalBets: sql`count(*)`,
      wonBets: sql`count(*) filter (where ${bankrollEntries.result} = 'won')`,
    }).from(bankrollEntries)
      .where(eq(bankrollEntries.userId, userId));

    const result = stats[0];
    const profit = Number(result.totalProfit || 0);
    const staked = Number(result.totalStaked || 0);
    const won = Number(result.wonBets || 0);
    const total = Number(result.totalBets || 0);
    
    const roi = staked > 0 ? (profit / staked) * 100 : 0;
    const winRate = total > 0 ? (won / total) * 100 : 0;

    res.json({
      profit: profit.toFixed(2),
      staked: staked.toFixed(2),
      roi: roi.toFixed(2),
      winRate: winRate.toFixed(2),
      totalBets: total
    });
  } catch (error) {
    res.status(500).json({ error: 'Erreur lors de la récupération des statistiques' });
  }
});

export default router;
