import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, ActivityIndicator, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '../../providers/AuthProvider';
import { Eye, EyeOff, Lock, Mail } from 'lucide-react-native';
import api from '../../lib/api';
import { z } from 'zod';

const loginSchema = z.object({
  email: z.string().email('Email invalide'),
  password: z.string().min(1, 'Mot de passe requis'),
});

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  
  const { signIn } = useAuth();
  const router = useRouter();

  const handleLogin = async () => {
    const result = loginSchema.safeParse({ email, password });
    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;
      setErrors({
        email: fieldErrors.email?.[0],
        password: fieldErrors.password?.[0],
      });
      return;
    }
    setErrors({});
    
    setLoading(true);
    try {
      const response = await api.post('/auth/login', { email, password });
      const { token, user } = response.data;
      await signIn(token, user);
      
      if (user.role === 'admin') {
        router.replace('/(admin)');
      } else {
        router.replace('/(tabs)');
      }
    } catch (error: any) {
      Alert.alert('Échec de connexion', error.response?.data?.error || 'Une erreur est survenue');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1 bg-slate-950"
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">
        <View className="flex-1 justify-center px-8 py-12">
          {/* Logo / Header */}
          <View className="items-center mb-12">
            <View className="w-20 h-20 bg-emerald-500 rounded-3xl items-center justify-center rotate-12 mb-6 shadow-xl shadow-emerald-500/50">
              <Text className="text-white text-4xl font-black -rotate-12">S</Text>
            </View>
            <Text className="text-white text-4xl font-bold tracking-tight">Smart<Text className="text-emerald-500">Tip</Text></Text>
            <Text className="text-slate-400 mt-2 text-center text-base">L'excellence du pronostic sportif</Text>
          </View>

          {/* Form */}
          <View className="space-y-6">
            <View>
              <Text className="text-slate-300 mb-2 ml-1 font-semibold">Email</Text>
              <View className="flex-row items-center bg-slate-900 border border-slate-800 rounded-2xl px-4 py-1">
                <Mail size={20} color="#64748b" />
                <TextInput
                  className="flex-1 text-white h-12 ml-3"
                  placeholder="votre@email.com"
                  placeholderTextColor="#475569"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  value={email}
                  onChangeText={setEmail}
                />
              </View>
              {errors.email && <Text className="text-red-500 text-xs mt-1 ml-1">{errors.email}</Text>}
            </View>

            <View>
              <Text className="text-slate-300 mb-2 ml-1 font-semibold">Mot de passe</Text>
              <View className="flex-row items-center bg-slate-900 border border-slate-800 rounded-2xl px-4 py-1">
                <Lock size={20} color="#64748b" />
                <TextInput
                  className="flex-1 text-white h-12 ml-3"
                  placeholder="••••••••"
                  placeholderTextColor="#475569"
                  secureTextEntry={!showPassword}
                  value={password}
                  onChangeText={setPassword}
                />
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                  {showPassword ? <EyeOff size={20} color="#64748b" /> : <Eye size={20} color="#64748b" />}
                </TouchableOpacity>
              </View>
              {errors.password && <Text className="text-red-500 text-xs mt-1 ml-1">{errors.password}</Text>}
            </View>

            <TouchableOpacity 
              className="bg-emerald-500 rounded-2xl h-14 items-center justify-center mt-4 shadow-lg shadow-emerald-500/30"
              onPress={handleLogin}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="white" />
              ) : (
                <Text className="text-white font-bold text-lg">Se connecter</Text>
              )}
            </TouchableOpacity>

            <View className="flex-row justify-center mt-6">
              <Text className="text-slate-400">Pas encore membre ? </Text>
              <TouchableOpacity onPress={() => router.push('/(auth)/register')}>
                <Text className="text-emerald-500 font-bold">S'inscrire</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
