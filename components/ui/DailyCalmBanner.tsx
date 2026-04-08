import Calmplay from '@/assets/images/calmplay.svg';
import { colors, fonts } from '@/constants/theme';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface DailyCalmBannerProps {
  onPress: () => void;
}

export default function DailyCalmBanner({ onPress }: DailyCalmBannerProps) {
  return (
    <View style={styles.container}>
      <View style={styles.topShape} />
      <View style={styles.bottomShape} />

      <View style={styles.content}>
        <View style={styles.textContainer}>
          <Text style={styles.title}>Daily Calm</Text>
          <Text style={styles.meta}>APR 30 • PAUSE PRACTICE</Text>
        </View>

        <TouchableOpacity
          style={styles.playButton}
          onPress={onPress}
          activeOpacity={0.85}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Calmplay width={36} height={36} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 95,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: '#F1DDCF',
    position: 'relative',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    paddingLeft: 22,
    paddingRight: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    zIndex: 2,
  },
  textContainer: {
    flex: 1,
    paddingRight: 14,
  },
  title: {
    fontFamily: fonts.bold,
    fontSize: 20,
    lineHeight: 26,
    color: colors.textDark,
    marginBottom: 2,
  },
  meta: {
    fontFamily: fonts.bold,
    fontSize: 11,
    lineHeight: 15,
    letterSpacing: 1.1,
    color: '#8E97FD',
  },
  playButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  topShape: {
    position: 'absolute',
    top: -8,
    right: 42,
    width: 110,
    height: 62,
    backgroundColor: '#F3C56B',
    borderBottomLeftRadius: 50,
    borderBottomRightRadius: 50,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    transform: [{ rotate: '-8deg' }],
  },
  bottomShape: {
    position: 'absolute',
    bottom: -14,
    left: '48%',
    width: 50,
    height: 34,
    backgroundColor: '#F28B82',
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    borderBottomLeftRadius: 14,
    borderBottomRightRadius: 14,
    transform: [{ rotate: '-12deg' }],
  },
});