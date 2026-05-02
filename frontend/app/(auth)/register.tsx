import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, ActivityIndicator, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '../../providers/AuthProvider';
import { Check, Eye, EyeOff, Lock, Mail, Square, User as UserIcon } from 'lucide-react-native';
import api from '../../lib/api';
import { z } from 'zod';

const registerSchema = z.object({
  username: z.string().min(3, "Pseudo trop court (min 3)"),
  email: z.string().email('Email invalide'),
  password: z.string().min(6, 'Mot de passe trop court (min 6)'),
});

export default function RegisterScreen() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [errors, setErrors] = useState<{ username?: string; email?: string; password?: string }>({});
  
  const { signIn } = useAuth();
  const router = useRouter();

  const handleRegister = async () => {
    const result = registerSchema.safeParse({ username, email, password });
    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;
      setErrors({
        username: fieldErrors.username?.[0],
        email: fieldErrors.email?.[0],
        password: fieldErrors.password?.[0],
      });
      return;
    }
    setErrors({});
    
    setLoading(true);
    try {
      const response = await api.post('/auth/register', { 
        username, 
        email, 
        password,
        role: isAdmin ? 'admin' : 'user'
      });
      const { token, user } = response.data;
      await signIn(token, user);
      
      router.replace('/(tabs)');
    } catch (error: any) {
      Alert.alert('Erreur', error.response?.data?.error || 'Une erreur est survenue');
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
          {/* Header */}
          <View className="items-center mb-10">
            <Text className="text-white text-3xl font-bold tracking-tight">Rejoignez <Text className="text-emerald-500">l'élite</Text></Text>
            <Text className="text-slate-400 mt-2 text-center text-base">Créez votre compte SmartTip en quelques secondes</Text>
          </View>

          {/* Form */}
          <View className="space-y-5">
            <View>
              <Text className="text-slate-300 mb-2 ml-1 font-semibold">Nom d'utilisateur</Text>
              <View className="flex-row items-center bg-slate-900 border border-slate-800 rounded-2xl px-4 py-1">
                <UserIcon size={20} color="#64748b" />
                <TextInput
                  className="flex-1 text-white h-12 ml-3"
                  placeholder="Votre pseudo"
                  placeholderTextColor="#475569"
                  value={username}
                  onChangeText={setUsername}
                />
              </View>
              {errors.username && <Text className="text-red-500 text-xs mt-1 ml-1">{errors.username}</Text>}
            </View>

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
                  placeholder="6 caractères minimum"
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
              className="flex-row items-center mt-2 ml-1"
              onPress={() => setIsAdmin(!isAdmin)}
              activeOpacity={0.7}
            >
              <View className={`w-6 h-6 rounded-md items-center justify-center border ${isAdmin ? 'bg-emerald-500 border-emerald-500' : 'bg-slate-900 border-slate-800'}`}>
                {isAdmin && <Check size={16} color="white" />}
              </View>
              <Text className="text-slate-300 ml-3 font-medium">Créer un compte administrateur</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              className="bg-emerald-500 rounded-2xl h-14 items-center justify-center mt-4 shadow-lg shadow-emerald-500/30"
              onPress={handleRegister}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="white" />
              ) : (
                <Text className="text-white font-bold text-lg">S'inscrire</Text>
              )}
            </TouchableOpacity>

            <View className="flex-row justify-center mt-6">
              <Text className="text-slate-400">Déjà inscrit ? </Text>
              <TouchableOpacity onPress={() => router.back()}>
                <Text className="text-emerald-500 font-bold">Se connecter</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
