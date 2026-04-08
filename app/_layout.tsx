import { useEffect } from "react";
import { Stack } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";

import { AppProvider } from "@/context/AppContext";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    "HelveticaNeue-Black": require("../assets/fonts/HelveticaNeueBlack.otf"),
    "HelveticaNeue-Bold": require("../assets/fonts/HelveticaNeueBold.otf"),
    "HelveticaNeue-Light": require("../assets/fonts/HelveticaNeueLight.otf"),
    "HelveticaNeue-Medium": require("../assets/fonts/HelveticaNeueMedium.otf"),
    "HelveticaNeue-Thin": require("../assets/fonts/HelveticaNeueThin.otf"),
  });

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <AppProvider>
      <SafeAreaProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(auth)" />
          <Stack.Screen name="(tabs)" />
          <Stack.Screen
            name="sleep-welcome"
            options={{
              presentation: "fullScreenModal",
              animation: "fade",
            }}
          />
        </Stack>
      </SafeAreaProvider>
    </AppProvider>
  );
}