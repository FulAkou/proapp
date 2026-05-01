import { Stack } from 'expo-router';

export default function AuthLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: '#0f172a' }, // Tailwind bg-slate-900
      }}
    >
      <Stack.Screen name="login" />
    </Stack>
  );
}
