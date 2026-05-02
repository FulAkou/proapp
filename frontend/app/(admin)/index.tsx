import React from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import { Shield, PlusCircle, Users, CheckCircle, ArrowLeft, BarChart3 } from 'lucide-react-native';
import { useRouter } from 'expo-router';

export default function AdminDashboard() {
  const router = useRouter();

  const AdminCard = ({ icon: Icon, title, subtitle, onPress, color = "emerald" }: any) => {
    const colorMap: any = {
      emerald: { bg: "bg-emerald-500/10", icon: "#10b981", border: "border-emerald-500/20" },
      blue: { bg: "bg-blue-500/10", icon: "#3b82f6", border: "border-blue-500/20" },
      purple: { bg: "bg-purple-500/10", icon: "#a855f7", border: "border-purple-500/20" },
      red: { bg: "bg-red-500/10", icon: "#ef4444", border: "border-red-500/20" },
    };

    const style = colorMap[color];

    return (
      <TouchableOpacity 
        onPress={onPress}
        className={`bg-slate-900/50 border ${style.border} rounded-[32px] p-6 mb-4 flex-row items-center`}
      >
        <View className={`${style.bg} w-14 h-14 rounded-2xl items-center justify-center mr-5`}>
          <Icon size={28} color={style.icon} />
        </View>
        <View className="flex-1">
          <Text className="text-white font-black text-lg tracking-tight">{title}</Text>
          <Text className="text-slate-500 text-sm mt-1">{subtitle}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-slate-950">
      <ScrollView className="flex-1 px-6">
        <View className="flex-row items-center justify-between py-4 mb-6">
          <View>
            <Text className="text-white text-3xl font-black tracking-tight">Zone <Text className="text-red-500">Admin</Text></Text>
            <Text className="text-slate-500 text-base mt-1">Contrôle total de la plateforme</Text>
          </View>
          <TouchableOpacity 
            onPress={() => router.replace('/(tabs)/profile')}
            className="w-10 h-10 bg-slate-900 rounded-full items-center justify-center"
          >
            <ArrowLeft size={20} color="#64748b" />
          </TouchableOpacity>
        </View>

        {/* Stats Overview */}
        <View className="bg-red-500 rounded-[40px] p-8 mb-8 shadow-2xl shadow-red-500/40">
          <Text className="text-red-100 font-bold uppercase tracking-widest text-xs mb-4">Aperçu Global</Text>
          <View className="flex-row justify-between">
            <View>
              <Text className="text-white text-3xl font-black">1,284</Text>
              <Text className="text-red-100 text-[10px] font-bold uppercase mt-1">Utilisateurs</Text>
            </View>
            <View className="w-[1px] bg-white/20 h-full" />
            <View>
              <Text className="text-white text-3xl font-black">452</Text>
              <Text className="text-red-100 text-[10px] font-bold uppercase mt-1">Picks Publiés</Text>
            </View>
            <View className="w-[1px] bg-white/20 h-full" />
            <View>
              <Text className="text-white text-3xl font-black">72%</Text>
              <Text className="text-red-100 text-[10px] font-bold uppercase mt-1">Win Rate Global</Text>
            </View>
          </View>
        </View>

        <AdminCard 
          icon={PlusCircle} 
          title="Nouveau Pronostic" 
          subtitle="Publier un pick expert sur l'application"
          color="emerald"
          onPress={() => router.push('/(admin)/add-prediction')}
        />

        <AdminCard 
          icon={CheckCircle} 
          title="Valider Résultats" 
          subtitle="Mettre à jour les scores et les statuts"
          color="blue"
        />

        <AdminCard 
          icon={Users} 
          title="Membres" 
          subtitle="Gérer les accès, bannir ou promouvoir"
          color="purple"
        />

        <AdminCard 
          icon={BarChart3} 
          title="Rapports" 
          subtitle="Analyse détaillée des performances"
          color="red"
        />
        
        <View className="mb-10" />
      </ScrollView>
    </SafeAreaView>
  );
}
