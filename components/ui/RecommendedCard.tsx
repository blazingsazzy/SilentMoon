

import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { colors, fonts } from '@/constants/theme';
import { RecommendedItem } from '@/constants/homeData';

interface RecommendedCardProps {
  item: RecommendedItem;
  onPress: () => void;
}

export default function RecommendedCard({ item, onPress }: RecommendedCardProps) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.88}>
      <View style={[styles.imageContainer, { backgroundColor: item.color }]}>
        <Image source={item.image} style={styles.illustration} resizeMode="cover" />
      </View>

      <View style={styles.textContainer}>
        <Text style={styles.title} numberOfLines={1}>
          {item.title}
        </Text>
        <Text style={styles.meta} numberOfLines={1}>
          {item.type} • {item.duration}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 162,
  },
  imageContainer: {
    width: 162,
    height: 118,
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  illustration: {
    width: '100%',
    height: '100%',
  },
  textContainer: {
    paddingHorizontal: 2,
  },
  title: {
    fontFamily: fonts.bold,
    fontSize: 18,
    lineHeight: 22,
    color: colors.textDark,
    marginBottom: 3,
  },
  meta: {
    fontFamily: fonts.medium,
    fontSize: 11,
    lineHeight: 14,
    letterSpacing: 0.5,
    color: '#A1A4B2',
  },
});

