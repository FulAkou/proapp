import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Prediction } from '../types/api';
import { Trophy, Clock, ChevronRight } from 'lucide-react-native';

interface PredictionCardProps {
  prediction: Prediction;
  onPress?: () => void;
}

export default function PredictionCard({ prediction, onPress }: PredictionCardProps) {
  const isWon = prediction.status === 'won';
  const isLost = prediction.status === 'lost';
  
  const statusColor = isWon ? 'text-emerald-400' : isLost ? 'text-red-400' : 'text-amber-400';
  const statusBg = isWon ? 'bg-emerald-500/10' : isLost ? 'bg-red-500/10' : 'bg-amber-500/10';

  return (
    <TouchableOpacity 
      onPress={onPress}
      activeOpacity={0.7}
      className="bg-slate-900/50 border border-slate-800 rounded-3xl p-5 mb-4"
    >
      <View className="flex-row justify-between items-start mb-4">
        <View className="flex-row items-center">
          <View className="w-10 h-10 bg-slate-800 rounded-2xl items-center justify-center mr-3">
            <Trophy size={20} color={isWon ? '#10b981' : '#64748b'} />
          </View>
          <View>
            <Text className="text-slate-400 text-xs font-bold uppercase tracking-widest">{prediction.sport}</Text>
            <Text className="text-white text-lg font-bold">{prediction.eventName}</Text>
          </View>
        </View>
        <View className={`${statusBg} px-3 py-1 rounded-full`}>
          <Text className={`${statusColor} text-[10px] font-black uppercase tracking-tighter`}>{prediction.status}</Text>
        </View>
      </View>

      <View className="flex-row items-center justify-between bg-slate-950/50 rounded-2xl p-4 border border-slate-800/50">
        <View>
          <Text className="text-slate-500 text-[10px] font-bold uppercase mb-1">Pronostic</Text>
          <Text className="text-emerald-500 font-bold text-base">{prediction.predictionLabel}</Text>
        </View>
        <View className="items-end">
          <Text className="text-slate-500 text-[10px] font-bold uppercase mb-1">Cote</Text>
          <Text className="text-white font-black text-xl">@{prediction.odds}</Text>
        </View>
      </View>

      <View className="flex-row items-center justify-between mt-4">
        <View className="flex-row items-center">
          <Clock size={14} color="#475569" />
          <Text className="text-slate-500 text-xs ml-1 font-medium">
            {new Date(prediction.startTime).toLocaleDateString()}
          </Text>
        </View>
        <View className="flex-row items-center">
          <Text className="text-emerald-500 text-xs font-bold mr-1">Voir l'analyse</Text>
          <ChevronRight size={14} color="#10b981" />
        </View>
      </View>
    </TouchableOpacity>
  );
}
