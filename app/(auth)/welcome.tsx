import { View, Text, ImageBackground, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import Button from '@/components/ui/Button';
import { Images } from '@/constants/images';
import {typography, spacing, fonts} from '@/constants/theme';
import Thelogo from '@/assets/images/Thelogo.svg';


export default function WelcomeScreen() {
  const router = useRouter();
  const { name } = useLocalSearchParams<{ name: string }>();

  return (
    <ImageBackground
      source={Images.welcomeBg}
      style={styles.root}
      resizeMode="cover"
    >
      <SafeAreaView style={styles.container}>

        {/* Top Section - Logo + Text */}
        <View style={styles.topSection}>
          <View style={styles.logoContainer}>
            <Thelogo width={160} height={40} />
          </View>
          <View style={styles.textContainer}>
            <Text style={styles.title}>
  Hi {name},{'\n'}Welcome {'\n'}
  <Text style={styles.titleThin}> to Silent Moon</Text>
</Text>
            <Text style={[typography.subtextWhite, styles.subtitle]}>
              Explore the app, Find some peace of mind to prepare for meditation.
            </Text>
          </View>
        </View>

        {/* Button */}
        <View style={styles.buttonContainer}>
          <Button
            label="Get Started"
            onPress={() => router.push('/choose-topic')}
            variant="white"
          />
        </View>

      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: 'transparent',
    alignItems: 'center',
    paddingHorizontal: spacing.screenPadding,
    justifyContent: 'space-between',
  },
  topSection: {
    alignItems: 'center',
  },
  logoContainer: {
    marginTop: 52,
    alignItems: 'center',
    marginBottom: 24,
  },
  textContainer: {
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  title: {
    ...typography.headingLarge,
    textAlign: 'center',
    marginBottom: 16,
  },
titleThin: {
  fontFamily: fonts.thin,
  fontWeight: '100',
  fontSize: 32,
  color: '#FFFFFF',
},

  subtitle: {
    textAlign: 'center',
  },
  buttonContainer: {
    width: '100%',
    paddingBottom: spacing.buttonBottom,
  },

  
});