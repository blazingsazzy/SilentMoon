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

import Backbutton from "@/assets/images/backbutton.svg";
import { Images } from "@/constants/images";
import { colors, fonts } from "@/constants/theme";

const { width, height } = Dimensions.get("screen");

type SleepCardItem = {
  id: string;
  title: string;
  subtitle: string;
  image: any;
};

const baseSleepCards: SleepCardItem[] = [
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

const sleepMusicCards: SleepCardItem[] = [
  ...baseSleepCards,
  {
    ...baseSleepCards[1],
    id: "5",
  },
  {
    ...baseSleepCards[0],
    id: "6",
  },
  {
    ...baseSleepCards[3],
    id: "7",
  },
  {
    ...baseSleepCards[2],
    id: "8",
  },
];

function SleepMusicCard({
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

export default function SleepMusicScreen() {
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
          <View style={styles.topBar}>
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => router.back()}
              style={styles.backButton}
            >
              <Backbutton width={44} height={44} />
            </TouchableOpacity>

            <Text style={styles.headerTitle}>Sleep Music</Text>

            <View style={styles.topBarSpacer} />
          </View>

          <View style={styles.grid}>
            {sleepMusicCards.map((item) => (
              <SleepMusicCard
                key={item.id}
                item={item}
                onPress={() => {
                  if (item.title === "Night Island") {
                    router.push("/sleep/music-player");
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
  topBar: {
    marginTop: 18,
    marginBottom: 26,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  backButton: {
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    fontFamily: fonts.bold,
    fontSize: 24,
    lineHeight: 30,
    color: colors.white,
    textAlign: "center",
  },
  topBarSpacer: {
    width: 44,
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