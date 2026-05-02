import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, SafeAreaView, Alert, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowLeft, ChevronDown, Calendar, Clock as ClockIcon } from 'lucide-react-native';
import api from '../../lib/api';

export default function AddPredictionScreen() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  // Form State
  const [sport, setSport] = useState<'Football' | 'Tennis' | 'Basketball'>('Football');
  const [status, setStatus] = useState<'Validé' | 'En cours' | 'Perdu'>('En cours');
  const [championship, setChampionship] = useState('');
  const [team1, setTeam1] = useState('');
  const [team2, setTeam2] = useState('');
  const [score1, setScore1] = useState('0');
  const [score2, setScore2] = useState('0');
  const [odds1, setOdds1] = useState('1');
  const [odds2, setOdds2] = useState('1');
  const [probability, setProbability] = useState('50');
  const [date, setDate] = useState(new Date().toLocaleDateString('fr-FR'));
  const [time, setTime] = useState(new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }));

  const handleSubmit = async () => {
    if (!championship || !team1 || !team2) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs obligatoires');
      return;
    }

    setLoading(true);
    try {
      await api.post('/picks', {
        sport,
        championship,
        team1,
        team2,
        score1: parseInt(score1),
        score2: parseInt(score2),
        odds1: parseFloat(odds1),
        odds2: parseFloat(odds2),
        date,
        time,
        probability: parseInt(probability),
        status,
      });

      Alert.alert('Succès', 'Rencontre ajoutée avec succès !');
      router.back();
    } catch (error: any) {
      Alert.alert('Erreur', error.response?.data?.error || 'Une erreur est survenue');
    } finally {
      setLoading(false);
    }
  };

  const InputField = ({ label, value, onChangeText, placeholder, keyboardType = "default", halfWidth = false }: any) => (
    <View className={halfWidth ? "flex-1 mr-2" : "w-full mb-4"}>
      <Text className="text-slate-700 text-sm font-semibold mb-2 ml-1">{label}</Text>
      <TextInput
        className="bg-slate-100 border border-slate-200 rounded-xl px-4 h-12 text-slate-900"
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#94a3b8"
        keyboardType={keyboardType}
      />
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <View className="flex-row items-center justify-between px-6 py-4 bg-white border-b border-slate-200">
        <Text className="text-slate-900 text-xl font-bold">Espace Admin</Text>
        <TouchableOpacity 
          onPress={() => router.back()}
          className="bg-slate-100 px-4 py-2 rounded-lg"
        >
          <Text className="text-slate-600 font-semibold">Retour à l'accueil</Text>
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1 px-6 pt-6">
        <View className="bg-white rounded-3xl p-6 mb-10 shadow-sm border border-slate-100">
          <Text className="text-slate-900 text-2xl font-bold mb-1">Ajouter une rencontre</Text>
          <Text className="text-slate-400 text-sm mb-6">Remplissez le formulaire pour ajouter une nouvelle rencontre sportive.</Text>

          {/* Sport & Status Row */}
          <View className="flex-row mb-4">
            <View className="flex-1 mr-2">
              <Text className="text-slate-700 text-sm font-semibold mb-2 ml-1">Sport</Text>
              <TouchableOpacity className="bg-slate-100 border border-slate-200 rounded-xl px-4 h-12 flex-row items-center justify-between">
                <Text className="text-slate-900">{sport}</Text>
                <ChevronDown size={18} color="#64748b" />
              </TouchableOpacity>
            </View>
            <View className="flex-1 ml-2">
              <Text className="text-slate-700 text-sm font-semibold mb-2 ml-1">Statut</Text>
              <TouchableOpacity className="bg-slate-100 border border-slate-200 rounded-xl px-4 h-12 flex-row items-center justify-between">
                <Text className="text-slate-900">{status}</Text>
                <ChevronDown size={18} color="#64748b" />
              </TouchableOpacity>
            </View>
          </View>

          {/* League */}
          <InputField label="Championnat" value={championship} onChangeText={setChampionship} placeholder="Nom du championnat" />

          {/* Teams Row */}
          <View className="flex-row mb-4">
            <InputField label="Équipe / Joueur 1" value={team1} onChangeText={setTeam1} placeholder="Nom de l'équipe 1" halfWidth />
            <View className="flex-1 ml-2">
              <InputField label="Équipe / Joueur 2" value={team2} onChangeText={setTeam2} placeholder="Nom de l'équipe 2" />
            </View>
          </View>

          {/* Scores Row */}
          <View className="flex-row mb-4">
            <InputField label="Score 1" value={score1} onChangeText={setScore1} keyboardType="numeric" halfWidth />
            <View className="flex-1 ml-2">
              <InputField label="Score 2" value={score2} onChangeText={setScore2} keyboardType="numeric" />
            </View>
          </View>

          {/* Odds Row */}
          <View className="flex-row mb-4">
            <InputField label="Cote 1" value={odds1} onChangeText={setOdds1} keyboardType="numeric" halfWidth />
            <View className="flex-1 ml-2">
              <InputField label="Cote 2" value={odds2} onChangeText={setOdds2} keyboardType="numeric" />
            </View>
          </View>

          {/* Probability */}
          <InputField label="Probabilité de victoire de l'équipe 1 (%)" value={probability} onChangeText={setProbability} keyboardType="numeric" />

          {/* Date & Time Row */}
          <View className="flex-row mb-8">
            <View className="flex-1 mr-2">
              <Text className="text-slate-700 text-sm font-semibold mb-2 ml-1">Date</Text>
              <View className="bg-slate-100 border border-slate-200 rounded-xl px-4 h-12 flex-row items-center">
                <TextInput className="flex-1 text-slate-900" value={date} onChangeText={setDate} />
                <Calendar size={18} color="#64748b" />
              </View>
            </View>
            <View className="flex-1 ml-2">
              <Text className="text-slate-700 text-sm font-semibold mb-2 ml-1">Heure</Text>
              <View className="bg-slate-100 border border-slate-200 rounded-xl px-4 h-12 flex-row items-center">
                <TextInput className="flex-1 text-slate-900" value={time} onChangeText={setTime} />
                <ClockIcon size={18} color="#64748b" />
              </View>
            </View>
          </View>

          {/* Submit Button */}
          <TouchableOpacity 
            className="bg-blue-600 rounded-xl h-14 items-center justify-center shadow-lg shadow-blue-500/30"
            onPress={handleSubmit}
            disabled={loading}
          >
            {loading ? <ActivityIndicator color="white" /> : <Text className="text-white font-bold text-lg">Ajouter la rencontre</Text>}
          </TouchableOpacity>
        </View>
        <View className="h-10" />
      </ScrollView>
    </SafeAreaView>
  );
}
