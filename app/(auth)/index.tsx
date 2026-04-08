import { View, Text, StyleSheet, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import Button from '@/components/ui/Button';
import { Images } from '@/constants/images';
import { colors, typography, spacing, layout } from '@/constants/theme';

export default function LandingScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>

      {/* Logo */}
      <View style={styles.logoContainer}>
        <Image
          source={Images.logo}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      {/* Illustration */}
      <View style={styles.illustrationContainer}>
        <Image
          source={Images.couch}
          style={styles.illustration}
          resizeMode="contain"
        />
      </View>

      {/* Text */}
      <View style={styles.textContainer}>
        <Text style={styles.tagline}>We are what we do</Text>
        <Text style={[typography.subtext, styles.subtext]}>
          Thousand of people are using silent moon{'\n'}for smalls meditation
        </Text>
      </View>

      {/* Buttons */}
      <View style={styles.buttonContainer}>
        <Button
          label="Sign Up"
          onPress={() => router.push('/sign-up')}
          variant="primary"
        />
        <View style={layout.footerRow}>
          <Text style={typography.label}>ALREADY HAVE AN ACCOUNT? </Text>
          <Text
            style={typography.labelPrimary}
            onPress={() => router.push('/sign-in')}
          >
            LOG IN
          </Text>
        </View>
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    paddingHorizontal: spacing.screenPadding,
  },
  logoContainer: {
    marginTop: 52,
    alignItems: 'center',
    marginBottom: 16,
  },
  logo: {
    width: 160,
    height: 40,
  },
  illustrationContainer: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  illustration: {
    width: '100%',
    height: 280,
  },
  textContainer: {
    alignItems: 'center',
    marginBottom: spacing.sectionGap,
    paddingHorizontal: 8,
  },
  tagline: {
    ...typography.heading,
    fontSize: 30,
    textAlign: 'center',
    marginBottom: 12,
  },
  subtext: {
    textAlign: 'center',
  },
  buttonContainer: {
    width: '100%',
    paddingBottom: 36,
    gap: 16,
  },
});