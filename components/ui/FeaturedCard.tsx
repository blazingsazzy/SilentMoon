import { FeaturedCard as FeaturedCardType } from "@/constants/homeData";
import { colors, fonts } from "@/constants/theme";
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";

interface FeaturedCardProps {
  item: FeaturedCardType;
  onPress: () => void;
}

export default function FeaturedCard({ item, onPress }: FeaturedCardProps) {
  const { width } = useWindowDimensions();

  const horizontalPadding = 20;
  const gap = 16;
  const calculatedWidth = width - horizontalPadding * 2 - gap;
  const cardWidth = Math.min(168, calculatedWidth / 2);

  const isDarkTextCard = item.buttonDark;

  return (
    <View
      style={[styles.card, { backgroundColor: item.color, width: cardWidth }]}
    >
      <Image
        source={item.image}
        style={styles.illustration}
        resizeMode="contain"
      />

      <View style={styles.content}>
        <View>
          <Text
            style={[
              styles.title,
              isDarkTextCard ? styles.titleDark : styles.titleLight,
            ]}
            numberOfLines={1}
          >
            {item.title}
          </Text>

          <Text
            style={[
              styles.type,
              isDarkTextCard ? styles.metaDark : styles.metaLight,
            ]}
            numberOfLines={1}
          >
            {item.type}
          </Text>
        </View>

        <View style={styles.footer}>
          <Text
            style={[
              styles.duration,
              isDarkTextCard ? styles.metaDark : styles.metaLight,
            ]}
          >
            {item.duration}
          </Text>

          <TouchableOpacity
            style={[
              styles.button,
              isDarkTextCard ? styles.buttonDark : styles.buttonLight,
            ]}
            onPress={onPress}
            activeOpacity={0.85}
          >
            <Text
              style={[
                styles.buttonLabel,
                isDarkTextCard
                  ? styles.buttonLabelDark
                  : styles.buttonLabelLight,
              ]}
            >
              START
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    height: 188,
    borderRadius: 18,
    overflow: "hidden",
    paddingHorizontal: 14,
    paddingTop: 12,
    paddingBottom: 14,
  },
  illustration: {
    position: "absolute",
    top: 2,
    right: 0,
    width: 180,
    height: 180,
  },
  content: {
    flex: 1,
    justifyContent: "flex-end",
  },
  title: {
    fontSize: 19,
    lineHeight: 24,
    marginBottom: 3,
  },
  titleLight: {
    fontFamily: fonts.bold,
    color: "#FFECCC",
  },
  titleDark: {
    fontFamily: fonts.bold,
    color: colors.textDark,
  },
  type: {
    fontFamily: fonts.bold,
    fontSize: 11,
    lineHeight: 14,
    letterSpacing: 1,
    marginBottom: 18,
  },
  duration: {
    fontFamily: fonts.medium,
    fontSize: 11,
    lineHeight: 14,
    letterSpacing: 0.3,
  },
  metaLight: {
    color: "rgba(255,255,255,0.85)",
  },
  metaDark: {
    color: "rgba(63,65,78,0.72)",
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  button: {
    minWidth: 72,
    height: 36,
    paddingHorizontal: 16,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonLight: {
    backgroundColor: colors.white,
  },
  buttonDark: {
    backgroundColor: colors.textDark,
  },
  buttonLabel: {
    fontFamily: fonts.bold,
    fontSize: 11,
    letterSpacing: 0.8,
  },
  buttonLabelLight: {
    color: colors.textDark,
  },
  buttonLabelDark: {
    color: colors.white,
  },
});
