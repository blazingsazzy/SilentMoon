import { useRouter } from "expo-router";
import React from "react";
import {
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import Medicon from "@/assets/images/medicon.svg";
import DailyCalmBanner from "@/components/ui/DailyCalmBanner";
import { Images } from "@/constants/images";
import { colors, fonts } from "@/constants/theme";

type MeditationCardItem = {
  id: string;
  title: string;
  image: any;
  overlayTitle?: boolean;
};

const meditationCards: MeditationCardItem[] = [
  {
    id: "1",
    title: "7 Days of Calm",
    image: Images.sevenDay,
  },
  {
    id: "2",
    title: "Anxiety Release",
    image: Images.anxRelease,
  },
  {
    id: "3",
    title: "Affirmation",
    image: Images.affirmation,
    overlayTitle: true,
  },
  {
    id: "4",
    title: "Sunset",
    image: Images.sunset,
    overlayTitle: true,
  },
];

function MeditationCard({
  item,
  onPress,
}: {
  item: MeditationCardItem;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity
      activeOpacity={0.88}
      style={styles.cardWrapper}
      onPress={onPress}
    >
      <ImageBackground
        source={item.image}
        style={styles.card}
        imageStyle={styles.cardImage}
        resizeMode="cover"
      >
        <View style={styles.cardOverlay}>
          <Text
            style={[
              styles.cardTitle,
              item.id === "1" && styles.sevenDayTitle,
              item.id === "2" && styles.anxietyTitle,
              item.overlayTitle && styles.overlayCardTitle,
            ]}
          >
            {item.title}
          </Text>
        </View>
      </ImageBackground>
    </TouchableOpacity>
  );
}

export default function MeditateScreen() {
  const router = useRouter();

  const handleDailyCalmPress = () => {
    console.log("Daily Calm pressed");
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Meditate</Text>
          <Text style={styles.subtitle}>
            we can learn how to recognize when our minds are doing their normal
            everyday acrobatics.
          </Text>
        </View>

        <View style={styles.iconGroupContainer}>
          <Medicon width="100%" height={80} />
        </View>

        <DailyCalmBanner onPress={handleDailyCalmPress} />

        <View style={styles.grid}>
          {meditationCards.map((item) => (
            <MeditationCard
              key={item.id}
              item={item}
              onPress={() => {
                if (item.id === "1") {
                  router.push("/focus-attention");
                  return;
                }

                console.log(`${item.title} pressed`);
              }}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    paddingTop: 18,
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  header: {
    alignItems: "center",
    marginBottom: 24,
    paddingHorizontal: 8,
  },
  title: {
    fontFamily: fonts.bold,
    fontSize: 28,
    lineHeight: 34,
    color: colors.textDark,
    marginBottom: 10,
  },
  subtitle: {
    fontFamily: fonts.medium,
    fontSize: 14,
    lineHeight: 24,
    color: colors.textMuted,
    textAlign: "center",
  },
  iconGroupContainer: {
    marginBottom: 24,
  },
  grid: {
    marginTop: 24,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 16,
  },
  cardWrapper: {
    width: "48%",
  },
  card: {
    height: 210,
    justifyContent: "flex-end",
  },
  cardImage: {
    borderRadius: 18,
  },
  cardOverlay: {
    flex: 1,
    justifyContent: "flex-end",
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  cardTitle: {
    fontFamily: fonts.bold,
    fontSize: 18,
    lineHeight: 22,
    color: colors.white,
  },
  sevenDayTitle: {
    maxWidth: 110,
  },
  anxietyTitle: {
    maxWidth: 110,
  },
  overlayCardTitle: {
    fontSize: 18,
    lineHeight: 26,
  },
});
