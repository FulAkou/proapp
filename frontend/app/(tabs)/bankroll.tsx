import React from 'react';
import { View, Text, ScrollView, RefreshControl, SafeAreaView } from 'react-native';
import { useBankroll } from '../../hooks/useBankroll';
import StatCard from '../../components/StatCard';
import { TrendingUp, Coins, Target, Activity, ShieldCheck } from 'lucide-react-native';

export default function BankrollScreen() {
  const { totalProfit, roi, totalBets, wonBets, loading, refetch } = useBankroll();
  const winRate = totalBets > 0 ? ((wonBets / totalBets) * 100).toFixed(1) : '0.0';
  const isProfitPositive = totalProfit >= 0;

  return (
    <SafeAreaView className="flex-1 bg-slate-950">
      <ScrollView 
        className="flex-1"
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 100 }}
        refreshControl={
          <RefreshControl refreshing={loading} onRefresh={refetch} tintColor="#10b981" />
        }
      >
        <View className="py-4 mb-6">
          <Text className="text-white text-3xl font-black tracking-tight">Ma <Text className="text-emerald-500">Bankroll</Text></Text>
          <Text className="text-slate-500 text-base mt-1">Analyse de vos performances</Text>
        </View>

        {/* Hero Profit Card */}
        <View className="bg-emerald-500 rounded-[40px] p-8 mb-8 shadow-2xl shadow-emerald-500/40 relative overflow-hidden">
          <View className="absolute -right-10 -top-10 opacity-20">
            <ShieldCheck size={200} color="white" />
          </View>
          
          <Text className="text-emerald-100 font-bold uppercase tracking-widest text-xs mb-2">Profit Net Total</Text>
          <View className="flex-row items-baseline">
            <Text className="text-white text-5xl font-black">{isProfitPositive ? '+' : ''}{totalProfit.toFixed(2)}</Text>
            <Text className="text-emerald-100 text-2xl font-bold ml-2">€</Text>
          </View>
          
          <View className="flex-row items-center mt-6 bg-white/20 self-start px-3 py-1 rounded-full">
            <TrendingUp size={14} color="white" />
            <Text className="text-white text-xs font-black ml-1">+{roi.toFixed(1)}% Yield</Text>
          </View>
        </View>

        {/* Stats Grid */}
        <View className="space-y-4">
          <View className="flex-row justify-between">
            <StatCard 
              title="ROI Total" 
              value={`${roi.toFixed(2)}%`} 
              icon={TrendingUp}
              colorClass={roi >= 0 ? "text-emerald-400" : "text-red-400"}
            />
            <StatCard 
              title="Mises" 
              value={totalBets.toString()} 
              icon={Coins}
            />
          </View>
          
          <View className="flex-row justify-between">
            <StatCard 
              title="Gagnés" 
              value={wonBets.toString()} 
              icon={Target}
              colorClass="text-emerald-400"
            />
            <StatCard 
              title="Win Rate" 
              value={`${winRate}%`} 
              icon={Activity}
            />
          </View>
        </View>

        <View className="mt-10 bg-slate-900/30 border border-slate-800/50 rounded-3xl p-6">
          <Text className="text-white font-bold text-lg mb-2">Besoin d'aide ?</Text>
          <Text className="text-slate-500 text-sm leading-5">
            Vos statistiques sont calculées automatiquement en fonction de vos paris enregistrés. Une gestion rigoureuse est la clé du succès.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
