export interface User {
  id: string;
  username: string;
  email: string;
  role: 'admin' | 'user';
  isBanned: boolean;
}

export type PredictionStatus = 'Validé' | 'En cours' | 'Perdu';

export interface Prediction {
  id: string;
  _id?: string;
  sport: 'Football' | 'Tennis' | 'Basketball';
  championship: string;
  team1: string;
  team2: string;
  score1: number;
  score2: number;
  odds1: number;
  odds2: number;
  date: string;
  time: string;
  probability: number;
  status: PredictionStatus;
}

export interface BankrollEntry {
  id: string;
  userId: string;
  predictionId: string | null;
  sport: string;
  stake: string;
  odds: string;
  result: 'pending' | 'won' | 'lost' | 'void';
  profitLoss: string | null;
}

export interface BankrollStats {
  profit: string;
  staked: string;
  roi: string;
  winRate: string;
  totalBets: number;
}
