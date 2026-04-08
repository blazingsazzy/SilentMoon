import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { signInSchema, SignInFormData } from '@/lib/schemas/signInSchema';
import InputField from '@/components/ui/InputField';
import Button from '@/components/ui/Button';
import SocialButton from '@/components/ui/SocialButton';
import { colors, typography, spacing, layout } from '@/constants/theme';
import BackArrow from '@/assets/images/arrow.svg';
import { getUser } from '@/lib/storage/user';

export default function SignInScreen() {
  const router = useRouter();

  const {
    control,
    handleSubmit,
    formState: { isValid },
  } = useForm<SignInFormData>({
    resolver: zodResolver(signInSchema),
    mode: 'onChange',
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (_data: SignInFormData) => {
  try {
    const user = await getUser();
    if (user) {
      router.replace('/(tabs)/home');
    } else {
      Alert.alert(
        'No account found',
        'Please sign up first before logging in.'
      );
    }
  } catch (error) {
    Alert.alert('Error', 'Something went wrong. Please try again.');
  }
};

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={layout.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >

       {/* Back Button */}
        <TouchableOpacity style={layout.backButton} onPress={() => router.push('/sign-up')}>
          <BackArrow width={48} height={48} />
        </TouchableOpacity>

        {/* Title */}
        <Text style={styles.title}>Welcome Back!</Text>

        {/* Social Buttons */}
        <SocialButton provider="facebook" onPress={() => {}} />
        <SocialButton provider="google" onPress={() => {}} />

        {/* Divider */}
        <View style={layout.dividerContainer}>
          <View style={layout.dividerLine} />
          <Text style={typography.label}>OR LOG IN WITH EMAIL</Text>
          <View style={layout.dividerLine} />
        </View>

        {/* Form Fields */}
        <InputField control={control} name="email" placeholder="Email address" keyboardType="email-address" />
        <InputField control={control} name="password" placeholder="Password" secureTextEntry />

        {/* Submit Button */}
        <View style={styles.buttonContainer}>
          <Button
            label="Log In"
            onPress={handleSubmit(onSubmit)}
            variant="primary"
            disabled={!isValid}
          />
        </View>

        {/* Forgot Password */}
        <TouchableOpacity onPress={() => {}}>
          <Text style={styles.forgotPassword}>Forgot Password?</Text>
        </TouchableOpacity>

        

      </ScrollView>

      {/* Footer */}
        <View style={layout.footerRow}>
          <Text style={typography.label}>ALREADY HAVE AN ACCOUNT? </Text>
          <Text style={typography.labelPrimary} onPress={() => router.push('/sign-up')}>
            SIGN UP
          </Text>
        </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    ...layout.container,
  },
  title: {
    ...typography.heading,
    textAlign: 'center',
    marginBottom: spacing.sectionGap,
  },
  buttonContainer: {
    marginTop: 20,
    marginBottom: 16,
  },
  forgotPassword: {
    ...typography.link,
    textAlign: 'center',
    marginBottom: spacing.sectionGap,
    color: colors.textDark,
  },
});