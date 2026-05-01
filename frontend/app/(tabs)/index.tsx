import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, RefreshControl, SafeAreaView } from 'react-native';
import api from '../../lib/api';
import { Prediction } from '../../types/api';
import PredictionCard from '../../components/PredictionCard';

export default function PredictionsScreen() {
  const [predictions, setPredictions] = useState<Prediction[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchPredictions = async () => {
    try {
      const response = await api.get('/picks');
      setPredictions(response.data);
    } catch (error) {
      console.error('Error fetching predictions:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchPredictions();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchPredictions();
  };

  return (
    <SafeAreaView className="flex-1 bg-slate-950">
      <View className="px-6 py-4">
        <Text className="text-white text-3xl font-black tracking-tight">Derniers <Text className="text-emerald-500">Picks</Text></Text>
        <Text className="text-slate-500 text-base mt-1">Sélectionnés par nos experts</Text>
      </View>

      {loading ? (
        <View className="flex-1 justify-center items-center">
          <ActivityIndicator size="large" color="#10b981" />
        </View>
      ) : (
        <FlatList
          data={predictions}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <PredictionCard prediction={item} />}
          contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 100 }}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#10b981" />
          }
          ListEmptyComponent={
            <View className="flex-1 items-center justify-center py-20">
              <View className="w-16 h-16 bg-slate-900 rounded-full items-center justify-center mb-4">
                <Text className="text-2xl">⏳</Text>
              </View>
              <Text className="text-slate-400 text-lg font-bold">Aucun pick pour le moment</Text>
              <Text className="text-slate-600 text-sm mt-2">Revenez plus tard !</Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
}
