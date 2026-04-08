import { useRouter } from "expo-router";
import React from "react";
import {
  Image,
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import Download from "@/assets/images/download.svg";
import Hex from "@/assets/images/hex.svg";
import Like from "@/assets/images/like.svg";
import { Images } from "@/constants/images";
import { colors, fonts } from "@/constants/theme";

export default function FocusAttentionScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ImageBackground
        source={Images.musicPlayerBg}
        style={styles.background}
        resizeMode="cover"
      >
        <View style={styles.topBar}>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => router.back()}
            style={styles.iconButton}
          >
            <Hex width={44} height={44} />
          </TouchableOpacity>

          <View style={styles.topActions}>
            <TouchableOpacity activeOpacity={0.85} style={styles.iconButton}>
              <Like width={44} height={44} />
            </TouchableOpacity>

            <TouchableOpacity activeOpacity={0.85} style={styles.iconButton}>
              <Download width={44} height={44} />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.centerContent}>
          <Text style={styles.title}>Focus Attention</Text>
          <Text style={styles.subtitle}>7 DAYS OF CALM</Text>
        </View>

        <View style={styles.bottomSection}>
          <Image
            source={Images.musicGroup}
            style={styles.musicGroup}
            resizeMode="contain"
          />
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F5F2",
  },
  background: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
  topBar: {
    paddingHorizontal: 14,
    paddingTop: 22,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  topActions: {
    flexDirection: "row",
    alignItems: "center",
    columnGap: 10,
  },
  iconButton: {
    alignItems: "center",
    justifyContent: "center",
  },
  centerContent: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontFamily: fonts.bold,
    fontSize: 38,
    lineHeight: 46,
    color: colors.textDark,
    textAlign: "center",
    marginBottom: 8,
  },
  subtitle: {
    fontFamily: fonts.bold,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 1.2,
    color: "#A1A4B2",
    textAlign: "center",
  },
  bottomSection: {
    paddingHorizontal: 0,
    paddingBottom: 0,
    alignItems: "center",
    justifyContent: "flex-end",
  },
  musicGroup: {
    width: "90%",
    height: 470,
  },
});
