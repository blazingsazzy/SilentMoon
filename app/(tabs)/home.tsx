import Thelogo from "@/assets/images/Thelogo-dark.svg";
import DailyThoughtBanner from "@/components/ui/DailyThoughtBanner";
import FeaturedCard from "@/components/ui/FeaturedCard";
import RecommendedCard from "@/components/ui/RecommendedCard";
import {
  featuredCards,
  FeaturedCard as FeaturedCardType,
  RecommendedItem,
  recommendedItems,
} from "@/constants/homeData";
import { colors, fonts } from "@/constants/theme";
import { getUser } from "@/lib/storage/user";
import { getGreeting } from "@/lib/utils/greeting";
import { useRouter } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const HORIZONTAL_PADDING = 20;
const SECTION_SPACING = 28;
const CARD_GAP = 16;
const router = useRouter();

export default function HomeScreen() {
  const [userName, setUserName] = useState<string>("");
  const [greeting, setGreeting] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const bootstrap = async () => {
      try {
        const user = await getUser();
        setUserName(user?.name ?? "Friend");
        setGreeting(getGreeting());
      } catch {
        setUserName("Friend");
        setGreeting(getGreeting());
      } finally {
        setLoading(false);
      }
    };

    bootstrap();
  }, []);

  const handleFeaturedPress = useCallback(
    (id: string) => {
      if (id === "1") {
        router.push("/happy-morning");
        return;
      }

      console.log("Featured card pressed:", id);
    },
    [router],
  );

  const handleRecommendedPress = useCallback((id: string) => {
    console.log("Recommended item pressed:", id);
  }, []);

  const handleDailyThoughtPress = useCallback(() => {
    console.log("Daily thought pressed");
  }, []);

  const renderFeaturedCard = useCallback(
    ({ item }: { item: FeaturedCardType }) => (
      <FeaturedCard item={item} onPress={() => handleFeaturedPress(item.id)} />
    ),
    [handleFeaturedPress],
  );

  const renderRecommendedCard = useCallback(
    ({ item }: { item: RecommendedItem }) => (
      <RecommendedCard
        item={item}
        onPress={() => handleRecommendedPress(item.id)}
      />
    ),
    [handleRecommendedPress],
  );

  const separator = useCallback(() => <View style={styles.separator} />, []);

  if (loading) {
    return (
      <SafeAreaView style={styles.loadingContainer} edges={["top"]}>
        <ActivityIndicator size="large" color={colors.primary} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        nestedScrollEnabled
      >
        <View style={styles.logoWrap}>
          <Thelogo width={160} height={40} />
        </View>

        <View style={styles.greetingBlock}>
          <Text style={styles.greetingText}>
            {greeting}, {userName}
          </Text>
          <Text style={styles.greetingSubtext}>
            We Wish you have a good day
          </Text>
        </View>

        <View style={styles.featuredSection}>
          <FlatList
            data={featuredCards}
            keyExtractor={(item) => item.id}
            renderItem={renderFeaturedCard}
            horizontal
            nestedScrollEnabled
            directionalLockEnabled
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalListContent}
            ItemSeparatorComponent={separator}
          />
        </View>

        <View style={styles.bannerSection}>
          <DailyThoughtBanner onPress={handleDailyThoughtPress} />
        </View>

        <View style={styles.recommendedSection}>
          <Text style={styles.sectionTitle}>Recommended for you</Text>

          <FlatList
            data={recommendedItems}
            keyExtractor={(item) => item.id}
            renderItem={renderRecommendedCard}
            horizontal
            nestedScrollEnabled
            directionalLockEnabled
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalListContent}
            ItemSeparatorComponent={separator}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    backgroundColor: "#F7F6F2",
    alignItems: "center",
    justifyContent: "center",
  },
  container: {
    flex: 1,
    backgroundColor: "#F7F6F2",
  },
  scrollContent: {
    paddingTop: 4,
    paddingBottom: 28,
  },
  logoWrap: {
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 6,
    marginBottom: 26,
  },
  greetingBlock: {
    paddingHorizontal: HORIZONTAL_PADDING,
    marginBottom: 22,
  },
  greetingText: {
    fontFamily: fonts.bold,
    fontSize: 26,
    lineHeight: 30,
    color: colors.textDark,
    marginBottom: 4,
  },
  greetingSubtext: {
    fontFamily: fonts.light,
    fontSize: 14,
    lineHeight: 20,
    color: "#A1A4B2",
  },
  featuredSection: {
    marginBottom: SECTION_SPACING,
  },
  bannerSection: {
    paddingHorizontal: HORIZONTAL_PADDING,
    marginBottom: SECTION_SPACING,
  },
  recommendedSection: {
    marginBottom: 8,
  },
  sectionTitle: {
    paddingHorizontal: HORIZONTAL_PADDING,
    fontFamily: fonts.bold,
    fontSize: 24,
    lineHeight: 30,
    color: colors.textDark,
    marginBottom: 18,
  },
  horizontalListContent: {
    paddingHorizontal: HORIZONTAL_PADDING,
  },
  separator: {
    width: CARD_GAP,
  },
});
