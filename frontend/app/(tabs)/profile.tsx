import React from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import { useAuth } from '../../providers/AuthProvider';
import { LogOut, User as UserIcon, Shield, ChevronRight, Settings, Bell, CreditCard } from 'lucide-react-native';
import { useRouter } from 'expo-router';

export default function ProfileScreen() {
  const { user, signOut } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    await signOut();
    router.replace('/(auth)/login');
  };

  const MenuItem = ({ icon: Icon, title, subtitle, onPress, color = "text-white", iconBg = "bg-slate-900" }: any) => (
    <TouchableOpacity 
      onPress={onPress}
      className="flex-row items-center justify-between py-4 border-b border-slate-900"
    >
      <View className="flex-row items-center">
        <View className={`${iconBg} w-10 h-10 rounded-xl items-center justify-center`}>
          <Icon size={20} color={color === "text-red-500" ? "#ef4444" : "#64748b"} />
        </View>
        <View className="ml-4">
          <Text className={`${color} font-bold text-base`}>{title}</Text>
          {subtitle && <Text className="text-slate-500 text-xs mt-0.5">{subtitle}</Text>}
        </View>
      </View>
      <ChevronRight size={18} color="#1e293b" />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView className="flex-1 bg-slate-950">
      <ScrollView className="flex-1 px-6">
        <View className="py-4 mb-6">
          <Text className="text-white text-3xl font-black tracking-tight">Mon <Text className="text-emerald-500">Compte</Text></Text>
        </View>

        {/* Profile Card */}
        <View className="bg-slate-900/50 border border-slate-800 rounded-[40px] p-8 items-center mb-10">
          <View className="w-24 h-24 bg-emerald-500/10 rounded-full items-center justify-center mb-4 border-4 border-slate-900">
            <UserIcon color="#10b981" size={48} />
          </View>
          <Text className="text-white font-black text-2xl">{user?.username}</Text>
          <Text className="text-slate-500 font-medium mb-4">{user?.email}</Text>
          
          <View className="flex-row bg-slate-950 px-4 py-2 rounded-2xl items-center">
            <Shield size={14} color={user?.role === 'admin' ? "#ef4444" : "#10b981"} />
            <Text className={`font-bold ml-2 text-xs uppercase tracking-widest ${user?.role === 'admin' ? "text-red-500" : "text-emerald-500"}`}>
              {user?.role === 'admin' ? "Administrateur" : "Membre Elite"}
            </Text>
          </View>
        </View>

        {/* Menu Sections */}
        <View className="mb-10">
          <Text className="text-slate-600 font-black text-[10px] uppercase tracking-[3px] mb-4 ml-1">Préférences</Text>
          <View className="bg-slate-900/20 rounded-[32px] px-6 py-2 border border-slate-900">
            <MenuItem icon={Bell} title="Notifications" subtitle="Alertes de nouveaux picks" />
            <MenuItem icon={CreditCard} title="Abonnement" subtitle="Gérer mon offre Elite" />
            <MenuItem icon={Settings} title="Paramètres" subtitle="Sécurité et confidentialité" />
          </View>
        </View>

        <View className="mb-10">
          <Text className="text-slate-600 font-black text-[10px] uppercase tracking-[3px] mb-4 ml-1">Actions</Text>
          <View className="bg-slate-900/20 rounded-[32px] px-6 py-2 border border-slate-900">
            {user?.role === 'admin' && (
              <MenuItem 
                icon={Shield} 
                title="Panel Admin" 
                color="text-red-500" 
                iconBg="bg-red-500/10"
                onPress={() => router.push('/(admin)')} 
              />
            )}
            <MenuItem 
              icon={LogOut} 
              title="Déconnexion" 
              color="text-red-500" 
              iconBg="bg-red-500/10"
              onPress={handleLogout} 
            />
          </View>
        </View>

        <Text className="text-center text-slate-700 text-[10px] font-bold uppercase tracking-widest mb-10">
          SmartTip v2.4.0 • Made for Champions
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}
