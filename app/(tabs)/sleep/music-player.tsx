import { Image } from "expo-image";
import { useRouter } from "expo-router";
import React from "react";
import { Dimensions, StyleSheet, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import Download from "@/assets/images/download.svg";
import Hex from "@/assets/images/hex.svg";
import Like from "@/assets/images/like.svg";
import { Images } from "@/constants/images";

const { width, height } = Dimensions.get("screen");

export default function SleepMusicPlayerScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <View style={styles.screen}>
        <Image
          source={Images.nightMusic}
          style={styles.background}
          contentFit="fill"
        />

        <View style={styles.topBar}>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => router.back()}
            style={styles.iconButton}
          >
            <Hex width={56} height={56} />
          </TouchableOpacity>

          <View style={styles.rightActions}>
            <TouchableOpacity activeOpacity={0.85} style={styles.iconButton}>
              <Like width={56} height={56} />
            </TouchableOpacity>

            <TouchableOpacity activeOpacity={0.85} style={styles.iconButton}>
              <Download width={56} height={56} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#03174C",
  },
  screen: {
    flex: 1,
    backgroundColor: "#03174C",
  },
  background: {
    position: "absolute",
    width,
    height,
  },
  topBar: {
    paddingHorizontal: 16,
    paddingTop: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  rightActions: {
    flexDirection: "row",
    alignItems: "center",
    columnGap: 12,
  },
  iconButton: {
    alignItems: "center",
    justifyContent: "center",
  },
});
