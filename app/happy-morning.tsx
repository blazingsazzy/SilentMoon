import { Images } from "@/constants/images";
import { colors, fonts } from "@/constants/theme";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Dimensions,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import BackButtonIcon from "@/assets/images/backbutton.svg";
import DownloadIcon from "@/assets/images/download.svg";
import LikeIcon from "@/assets/images/like.svg";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

type NarratorTab = "male" | "female";

type TrackItem = {
  id: string;
  title: string;
  duration: string;
  icon: any;
};

const maleTracks: TrackItem[] = [
  {
    id: "1",
    title: "Focus Attention",
    duration: "10 MIN",
    icon: Images.attention,
  },
  {
    id: "2",
    title: "Body Scan",
    duration: "5 MIN",
    icon: Images.play,
  },
  {
    id: "3",
    title: "Making Happiness",
    duration: "3 MIN",
    icon: Images.play,
  },
];

const femaleTracks: TrackItem[] = [
  {
    id: "1",
    title: "Focus Attention",
    duration: "10 MIN",
    icon: Images.attention,
  },
  {
    id: "2",
    title: "Body Scan",
    duration: "5 MIN",
    icon: Images.play,
  },
  {
    id: "3",
    title: "Making Happiness",
    duration: "3 MIN",
    icon: Images.play,
  },
];

function TopIconButton({
  children,
  onPress,
}: {
  children: React.ReactNode;
  onPress?: () => void;
}) {
  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [
          styles.topIconButton,
          pressed && styles.topIconButtonPressed,
        ]}
      >
        {children}
      </Pressable>
    );
  }

  return <View style={styles.topIconButton}>{children}</View>;
}

function VoiceTabSwitch({
  activeTab,
  onChange,
}: {
  activeTab: NarratorTab;
  onChange: (tab: NarratorTab) => void;
}) {
  return (
    <View style={styles.tabSection}>
      <Text style={styles.tabHeading}>Pick a Narrator</Text>

      <View style={styles.tabRow}>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => onChange("male")}
          style={styles.tabButton}
        >
          <Text
            style={[
              styles.tabLabel,
              activeTab === "male"
                ? styles.tabLabelActive
                : styles.tabLabelInactive,
            ]}
          >
            MALE VOICE
          </Text>
          {activeTab === "male" && <View style={styles.tabIndicator} />}
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => onChange("female")}
          style={styles.tabButton}
        >
          <Text
            style={[
              styles.tabLabel,
              activeTab === "female"
                ? styles.tabLabelActive
                : styles.tabLabelInactive,
            ]}
          >
            FEMALE VOICE
          </Text>
          {activeTab === "female" && <View style={styles.tabIndicator} />}
        </TouchableOpacity>
      </View>
    </View>
  );
}

function TrackListItem({ item }: { item: TrackItem }) {
  return (
    <TouchableOpacity activeOpacity={0.82} style={styles.trackItem}>
      <Image source={item.icon} style={styles.trackIcon} resizeMode="contain" />

      <View style={styles.trackTextBlock}>
        <Text style={styles.trackTitle}>{item.title}</Text>
        <Text style={styles.trackDuration}>{item.duration}</Text>
      </View>
    </TouchableOpacity>
  );
}

export default function HappyMorningScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<NarratorTab>("male");

  const currentTracks = activeTab === "male" ? maleTracks : femaleTracks;

  return (
    <View style={styles.screen}>
      <View style={styles.heroWrapper}>
        <Image
          source={Images.sun}
          style={styles.heroImage}
          resizeMode="cover"
        />

        <SafeAreaView edges={["top"]} style={styles.heroSafeArea}>
          <View style={styles.topButtonsRow}>
            <TopIconButton onPress={() => router.back()}>
              <BackButtonIcon width={40} height={40} />
            </TopIconButton>

            <View style={styles.rightButtons}>
              <TopIconButton>
                <LikeIcon width={42} height={42} />
              </TopIconButton>

              <TopIconButton>
                <DownloadIcon width={42} height={42} />
              </TopIconButton>
            </View>
          </View>
        </SafeAreaView>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>Happy Morning</Text>
        <Text style={styles.type}>COURSE</Text>

        <Text style={styles.description}>
          Ease the mind into a restful night’s sleep with these deep, amblent
          tones.
        </Text>

        <Image
          source={Images.favorite}
          style={styles.statsImage}
          resizeMode="contain"
        />

        <VoiceTabSwitch activeTab={activeTab} onChange={setActiveTab} />

        <FlatList
          data={currentTracks}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <TrackListItem item={item} />}
          scrollEnabled={false}
          showsVerticalScrollIndicator={false}
          ItemSeparatorComponent={() => <View style={styles.trackSeparator} />}
          contentContainerStyle={styles.listContent}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#F8F8F8",
  },
  heroWrapper: {
    width: "100%",
    height: 290,
    overflow: "hidden",
    backgroundColor: "#2E3148",
  },
  heroImage: {
    width: SCREEN_WIDTH,
    height: 290,
  },
  heroSafeArea: {
    ...StyleSheet.absoluteFillObject,
  },
  topButtonsRow: {
    paddingHorizontal: 16,
    paddingTop: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  rightButtons: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  topIconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(59, 63, 90, 0.72)",
    alignItems: "center",
    justifyContent: "center",
  },
  topIconButtonPressed: {
    opacity: 0.82,
  },
  content: {
    flex: 1,
    backgroundColor: "#F8F8F8",
    paddingTop: 20,
    paddingHorizontal: 16,
  },
  title: {
    fontFamily: fonts.bold,
    fontSize: 33,
    lineHeight: 39,
    color: colors.textDark,
    marginBottom: 4,
    letterSpacing: -0.5,
  },
  type: {
    fontFamily: fonts.bold,
    fontSize: 11,
    lineHeight: 15,
    letterSpacing: 1.3,
    color: "#A0A3B1",
    marginBottom: 14,
  },
  description: {
    fontFamily: fonts.light,
    fontSize: 16,
    lineHeight: 25,
    color: "#A0A3B1",
    marginBottom: 16,
    maxWidth: "96%",
  },
  statsImage: {
    width: 210,
    height: 24,
    marginBottom: 28,
  },
  tabSection: {
    marginBottom: 8,
  },
  tabHeading: {
    fontFamily: fonts.bold,
    fontSize: 24,
    lineHeight: 30,
    color: colors.textDark,
    marginBottom: 16,
    letterSpacing: -0.2,
  },
  tabRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    columnGap: 34,
    borderBottomWidth: 1,
    borderBottomColor: "#E6E6E6",
  },
  tabButton: {
    paddingBottom: 12,
    position: "relative",
  },
  tabLabel: {
    fontFamily: fonts.bold,
    fontSize: 15,
    lineHeight: 18,
    letterSpacing: 0.5,
  },
  tabLabelActive: {
    color: colors.primary,
  },
  tabLabelInactive: {
    color: "#A0A3B1",
  },
  tabIndicator: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: -1,
    height: 3,
    backgroundColor: colors.primary,
    borderRadius: 2,
  },
  listContent: {
    paddingTop: 8,
    paddingBottom: 20,
  },
  trackItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
  },
  trackIcon: {
    width: 54,
    height: 54,
    marginRight: 16,
  },
  trackTextBlock: {
    flex: 1,
    justifyContent: "center",
  },
  trackTitle: {
    fontFamily: fonts.medium,
    fontSize: 18,
    lineHeight: 22,
    color: colors.textDark,
    marginBottom: 4,
  },
  trackDuration: {
    fontFamily: fonts.bold,
    fontSize: 11,
    lineHeight: 14,
    letterSpacing: 0.9,
    color: "#A0A3B1",
  },
  trackSeparator: {
    height: 1,
    backgroundColor: "#E9E9E9",
  },
});
