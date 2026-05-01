import { Tabs } from 'expo-router';
import { Trophy, Wallet, User, LayoutDashboard } from 'lucide-react-native';
import { BlurView } from 'expo-blur';
import { Platform, View } from 'react-native';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          position: 'absolute',
          backgroundColor: '#020617', // slate-950
          borderTopColor: '#1e293b', // slate-800
          borderTopWidth: 1,
          height: Platform.OS === 'ios' ? 88 : 68,
          paddingBottom: Platform.OS === 'ios' ? 30 : 12,
          paddingTop: 12,
          elevation: 0,
        },
        tabBarActiveTintColor: '#10b981', // emerald-500
        tabBarInactiveTintColor: '#475569', // slate-600
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '800',
          textTransform: 'uppercase',
          letterSpacing: 1,
          marginTop: 4,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Picks',
          tabBarIcon: ({ color, focused }) => (
            <View className={focused ? "bg-emerald-500/10 p-2 rounded-xl" : ""}>
              <Trophy size={20} color={color} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="bankroll"
        options={{
          title: 'Stats',
          tabBarIcon: ({ color, focused }) => (
            <View className={focused ? "bg-emerald-500/10 p-2 rounded-xl" : ""}>
              <Wallet size={20} color={color} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Moi',
          tabBarIcon: ({ color, focused }) => (
            <View className={focused ? "bg-emerald-500/10 p-2 rounded-xl" : ""}>
              <User size={20} color={color} />
            </View>
          ),
        }}
      />
      {/* Cacher l'onglet explore s'il existe toujours */}
      <Tabs.Screen
        name="explore"
        options={{
          href: null,
        }}
      />
    </Tabs>
  );
}
