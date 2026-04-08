import { useRouter } from "expo-router";
import React from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import Backbutton from "@/assets/images/backbutton.svg";
import Download from "@/assets/images/download.svg";
import Like from "@/assets/images/like.svg";
import { Images } from "@/constants/images";
import { colors, fonts } from "@/constants/theme";

type RelatedItem = {
  id: string;
  title: string;
  subtitle: string;
  image: any;
};

const relatedItems: RelatedItem[] = [
  {
    id: "1",
    title: "Moon Clouds",
    subtitle: "45 MIN • SLEEP MUSIC",
    image: Images.moonClouds,
  },
  {
    id: "2",
    title: "Sweet Sleep",
    subtitle: "45 MIN • SLEEP MUSIC",
    image: Images.sweetSleep,
  },
];

function RelatedCard({ item }: { item: RelatedItem }) {
  return (
    <TouchableOpacity
      activeOpacity={0.88}
      style={styles.relatedCard}
      onPress={() => console.log(`${item.title} pressed`)}
    >
      <Image
        source={item.image}
        style={styles.relatedImage}
        resizeMode="cover"
      />
      <Text style={styles.relatedTitle}>{item.title}</Text>
      <Text style={styles.relatedSubtitle}>{item.subtitle}</Text>
    </TouchableOpacity>
  );
}

export default function SleepDetailScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.heroSection}>
          <Image
            source={Images.night}
            style={styles.heroImage}
            resizeMode="cover"
          />

          <View style={styles.topBar}>
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => router.back()}
              style={styles.topIconButton}
            >
              <Backbutton width={44} height={44} />
            </TouchableOpacity>

            <View style={styles.topActions}>
              <TouchableOpacity
                activeOpacity={0.85}
                style={styles.topIconButton}
              >
                <Like width={44} height={44} />
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.85}
                style={styles.topIconButton}
              >
                <Download width={44} height={44} />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <View style={styles.contentSection}>
          <Text style={styles.title}>Night Island</Text>
          <Text style={styles.meta}>45 MIN • SLEEP MUSIC</Text>

          <Text style={styles.description}>
            Ease the mind into a restful night’s sleep with these deep, amblent
            tones.
          </Text>

          <Image
            source={Images.nightFavorite}
            style={styles.statsImage}
            resizeMode="contain"
          />

          <View style={styles.divider} />

          <Text style={styles.relatedHeading}>Related</Text>

          <View style={styles.relatedRow}>
            {relatedItems.map((item) => (
              <RelatedCard key={item.id} item={item} />
            ))}
          </View>

          <TouchableOpacity
            activeOpacity={0.9}
            style={styles.playButton}
            onPress={() => router.push("/sleep/music-player")}
          >
            <Text style={styles.playButtonText}>PLAY</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#03174C",
  },
  scrollContent: {
    paddingBottom: 32,
    backgroundColor: "#03174C",
  },
  heroSection: {
    position: "relative",
  },
  heroImage: {
    width: "100%",
    height: 230,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  topBar: {
    position: "absolute",
    top: 18,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  topActions: {
    flexDirection: "row",
    alignItems: "center",
    columnGap: 10,
  },
  topIconButton: {
    alignItems: "center",
    justifyContent: "center",
  },
  contentSection: {
    paddingHorizontal: 20,
    paddingTop: 28,
  },
  title: {
    fontFamily: fonts.bold,
    fontSize: 24,
    lineHeight: 44,
    color: colors.white,
    marginBottom: 14,
  },
  meta: {
    fontFamily: fonts.bold,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 1.2,
    color: "rgba(235, 235, 245, 0.6)",
    marginBottom: 20,
  },
  description: {
    fontFamily: fonts.light,
    fontSize: 16,
    lineHeight: 20,
    color: "rgba(235, 235, 245, 0.72)",
    marginBottom: 16,
  },
  statsImage: {
    width: "100%",
    height: 20,
    marginBottom: 20,
  },
  divider: {
    height: 1,
    backgroundColor: "rgba(255,255,255,0.08)",
    marginBottom: 32,
  },
  relatedHeading: {
    fontFamily: fonts.bold,
    fontSize: 20,
    lineHeight: 34,
    color: colors.white,
    marginBottom: 22,
  },
  relatedRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 34,
  },
  relatedCard: {
    width: "48%",
  },
  relatedImage: {
    width: "100%",
    height: 100,
    borderRadius: 18,
    marginBottom: 14,
  },
  relatedTitle: {
    fontFamily: fonts.bold,
    fontSize: 16,
    lineHeight: 28,
    color: colors.white,
    marginBottom: 6,
  },
  relatedSubtitle: {
    fontFamily: fonts.bold,
    fontSize: 10,
    lineHeight: 14,
    letterSpacing: 0.8,
    color: "rgba(235, 235, 245, 0.6)",
  },
  playButton: {
    height: 74,
    borderRadius: 37,
    backgroundColor: "#8E97FD",
    alignItems: "center",
    justifyContent: "center",
  },
  playButtonText: {
    fontFamily: fonts.bold,
    fontSize: 16,
    lineHeight: 20,
    letterSpacing: 1.2,
    color: colors.white,
  },
});
