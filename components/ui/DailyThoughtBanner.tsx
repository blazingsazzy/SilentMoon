import { Images } from '@/constants/images';
import { colors, fonts } from '@/constants/theme';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface DailyThoughtBannerProps {
  onPress: () => void;
}

export default function DailyThoughtBanner({ onPress }: DailyThoughtBannerProps) {
  return (
    <View style={styles.container}>
      <Image
        source={Images.dailyThought}
        style={styles.backgroundImage}
        resizeMode="cover"
      />

      <View style={styles.content}>
        <View style={styles.textContainer}>
          <Text style={styles.title}>Daily Thought</Text>
          <Text style={styles.meta}>MEDITATION • 3-10 MIN</Text>
        </View>

        <TouchableOpacity
          style={styles.playButton}
          onPress={onPress}
          activeOpacity={0.85}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Text style={styles.playIcon}>▶</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 84,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: '#333242',
  },
  backgroundImage: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
  content: {
    flex: 1,
    paddingLeft: 34,
    paddingRight: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  textContainer: {
    flex: 1,
    paddingRight: 14,
  },
  title: {
    fontFamily: fonts.bold,
    fontSize: 20,
    lineHeight: 26,
    color: colors.white,
    marginBottom: 1,
    letterSpacing: -0.2,
  },
  meta: {
    fontFamily: fonts.bold,
    fontSize: 11,
    lineHeight: 15,
    letterSpacing: 1.1,
    color: 'rgba(255,255,255,0.82)',
  },
  playButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  playIcon: {
    color: '#3F414E',
    fontSize: 14,
    marginLeft: 2,
  },
});