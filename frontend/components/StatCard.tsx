import React from 'react';
import { View, Text } from 'react-native';
import { LucideIcon } from 'lucide-react-native';

interface StatCardProps {
  title: string;
  value: string;
  icon: LucideIcon;
  colorClass?: string;
}

export default function StatCard({ title, value, icon: Icon, colorClass = "text-white" }: StatCardProps) {
  return (
    <View className="bg-slate-900/50 border border-slate-800 rounded-3xl p-5 flex-1 mx-1">
      <View className="w-10 h-10 bg-slate-950 rounded-2xl items-center justify-center mb-3">
        <Icon size={20} color="#64748b" />
      </View>
      <Text className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-1">{title}</Text>
      <Text className={`${colorClass} text-xl font-black`}>{value}</Text>
    </View>
  );
}
