export interface User {
  id: string;
  username: string;
  email: string;
  role: 'admin' | 'user';
  isBanned: boolean;
}

export interface Prediction {
  id: string;
  adminId: string;
  sport: 'Football' | 'NBA' | 'Tennis';
  eventName: string;
  startTime: string;
  predictionLabel: string;
  odds: string;
  analysis: string | null;
  status: 'pending' | 'won' | 'lost' | 'void';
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
