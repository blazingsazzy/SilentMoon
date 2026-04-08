import { Image } from "expo-image";
import { useRouter } from "expo-router";
import React from "react";
import {
  Dimensions,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import Medicon from "@/assets/images/medicon.svg";
import { Images } from "@/constants/images";
import { colors, fonts } from "@/constants/theme";

const { width, height } = Dimensions.get("screen");

type SleepCardItem = {
  id: string;
  title: string;
  subtitle: string;
  image: any;
};

const sleepCards: SleepCardItem[] = [
  {
    id: "1",
    title: "Night Island",
    subtitle: "45 MIN • SLEEP MUSIC",
    image: Images.nightIsland,
  },
  {
    id: "2",
    title: "Sweet Sleep",
    subtitle: "45 MIN • SLEEP MUSIC",
    image: Images.sweetSleep,
  },
  {
    id: "3",
    title: "Good Night",
    subtitle: "45 MIN • SLEEP MUSIC",
    image: Images.goodNight,
  },
  {
    id: "4",
    title: "Moon Clouds",
    subtitle: "45 MIN • SLEEP MUSIC",
    image: Images.moonClouds,
  },
];

function SleepCard({
  item,
  onPress,
}: {
  item: SleepCardItem;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity
      activeOpacity={0.88}
      style={styles.cardWrapper}
      onPress={onPress}
    >
      <Image source={item.image} style={styles.cardImage} contentFit="cover" />
      <Text style={styles.cardTitle}>{item.title}</Text>
      <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
    </TouchableOpacity>
  );
}

export default function SleepScreen() {
  const router = useRouter();
  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <View style={styles.screen}>
        <Image
          source={Images.sleepback}
          style={styles.background}
          contentFit="fill"
        />

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <View style={styles.topSpacer} />

          <View style={styles.header}>
            <Text style={styles.title}>Sleep Stories</Text>
            <Text style={styles.subtitle}>
              Soothing bedtime stories to help you fall into a deep and natural
              sleep
            </Text>
          </View>

          <View style={styles.iconGroupContainer}>
            <Medicon width="100%" height={80} />
          </View>

          <TouchableOpacity
            activeOpacity={0.9}
            style={styles.heroCardWrap}
            onPress={() => router.push("/sleep/sleep-music")}
          >
            <Image
              source={Images.oceanMoon}
              style={styles.heroCard}
              contentFit="cover"
            />
          </TouchableOpacity>

          <View style={styles.grid}>
            {sleepCards.map((item) => (
              <SleepCard
                key={item.id}
                item={item}
                onPress={() => {
                  if (item.id === "1") {
                    router.push("/sleep/sleep-detail");
                    return;
                  }

                  console.log(`${item.title} pressed`);
                }}
              />
            ))}
          </View>
        </ScrollView>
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
  scrollContent: {
    paddingBottom: 28,
    paddingHorizontal: 16,
  },
  topSpacer: {
    height: 48,
  },
  header: {
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  title: {
    fontFamily: fonts.bold,
    fontSize: 26,
    lineHeight: 36,
    color: colors.white,
    marginBottom: 10,
    textAlign: "center",
  },
  subtitle: {
    fontFamily: fonts.medium,
    fontSize: 16,
    lineHeight: 24,
    color: "rgba(235, 235, 245, 0.78)",
    textAlign: "center",
  },
  iconGroupContainer: {
    marginBottom: 18,
  },
  heroCardWrap: {
    width: "100%",
    marginBottom: 20,
  },
  heroCard: {
    width: "100%",
    height: 180,
    borderRadius: 18,
    overflow: "hidden",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 18,
  },
  cardWrapper: {
    width: "48%",
  },
  cardImage: {
    width: "100%",
    height: 108,
    borderRadius: 14,
    marginBottom: 10,
    overflow: "hidden",
  },
  cardTitle: {
    fontFamily: fonts.bold,
    fontSize: 16,
    lineHeight: 28,
    color: colors.white,
    marginBottom: 4,
  },
  cardSubtitle: {
    fontFamily: fonts.bold,
    fontSize: 10,
    lineHeight: 14,
    letterSpacing: 0.8,
    color: "rgba(235, 235, 245, 0.66)",
  },
});
