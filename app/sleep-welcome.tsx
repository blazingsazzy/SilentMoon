import React from "react";
import {
  View,
  StyleSheet,
  ImageBackground,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

import { useAppContext } from "@/context/AppContext";
import { Images } from "@/constants/images";
import { spacing } from "@/constants/theme";
import Button from "@/components/ui/Button";

export default function SleepWelcomeScreen() {
  const router = useRouter();
  const { setSleepOnboardingSeen } = useAppContext();

  const handleGetStarted = () => {
    setSleepOnboardingSeen(true);
    router.replace("/(tabs)/sleep");
  };

  return (
    <ImageBackground
      source={Images.welcomeSleep}
      style={styles.background}
      resizeMode="cover"
    >
      <SafeAreaView style={styles.container} edges={["top"]}>
        <View style={styles.buttonContainer}>
          <Button
            label="Get Started"
            onPress={handleGetStarted}
            variant="primary"
          />
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: "transparent",
    paddingHorizontal: spacing.screenPadding,
    justifyContent: "flex-end",
  },
  buttonContainer: {
    width: "100%",
    paddingBottom: 36,
    minHeight: 60,
    justifyContent: "center",
  },
});