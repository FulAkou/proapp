import { useState, useEffect } from 'react';
import api from '../lib/api';

export function useBankroll() {
  const [totalProfit, setTotalProfit] = useState(0);
  const [roi, setRoi] = useState(0);
  const [totalBets, setTotalBets] = useState(0);
  const [wonBets, setWonBets] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBankrollStats();
  }, []);

  const fetchBankrollStats = async () => {
    try {
      setLoading(true);
      const response = await api.get('/bankroll/stats');
      const data = response.data;
      
      setTotalProfit(parseFloat(data.profit) || 0);
      setRoi(parseFloat(data.roi) || 0);
      setTotalBets(data.totalBets || 0);
      setWonBets(parseFloat(data.winRate) * (data.totalBets / 100) || 0); // Convert winRate back to wonBets approximately or return wonBets from backend. 
      // Actually, I will just use the stats returned, but we should probably fetch the bets list if we want to show it.
      // Wait, we just need the aggregated stats for the dashboard.
      
    } catch (error) {
      console.error('Error fetching bankroll:', error);
    } finally {
      setLoading(false);
    }
  };

  return { totalProfit, roi, totalBets, wonBets: Math.round(wonBets), loading, refetch: fetchBankrollStats };
}
