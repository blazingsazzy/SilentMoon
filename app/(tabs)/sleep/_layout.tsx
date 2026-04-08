import { Stack } from 'expo-router';

export default function SleepLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="sleep-detail" />
      <Stack.Screen name="sleep-music" />
      <Stack.Screen name="music-player" />
    </Stack>
  );
}