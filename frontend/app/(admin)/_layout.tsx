import { Stack, useRouter } from 'expo-router';
import { TouchableOpacity, Text } from 'react-native';
import { useAuth } from '../../providers/AuthProvider';
import React from 'react';

const AdminLayout = () => {
  const router = useRouter();
  const { signOut } = useAuth();

  const handleLogout = async () => {
    await signOut();
    router.replace('/(auth)/login');
  };

  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: '#020617', // slate-950
        },
        headerTintColor: '#fff',
        contentStyle: { backgroundColor: '#020617' },
      }}
    >
      <Stack.Screen 
        name="index" 
        options={{ 
          title: 'Dashboard Admin',
          headerRight: () => (
            <TouchableOpacity onPress={handleLogout}>
              <Text className="text-red-500 font-bold">Déconnexion</Text>
            </TouchableOpacity>
          )
        }} 
      />
    </Stack>
  );
};

export default AdminLayout;
