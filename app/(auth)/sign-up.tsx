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
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { signUpSchema, SignUpFormData } from '@/lib/schemas/signUpSchema';
import InputField from '@/components/ui/InputField';
import Button from '@/components/ui/Button';
import SocialButton from '@/components/ui/SocialButton';
import { colors, typography, spacing, layout } from '@/constants/theme';
import BackArrow from '@/assets/images/arrow.svg';
import { saveUser } from '@/lib/storage/user';



export default function SignUpScreen() {
  const router = useRouter();

  const {
    control,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<SignUpFormData>({
    resolver: zodResolver(signUpSchema),
    mode: 'onChange',
    defaultValues: {
      username: '',
      email: '',
      password: '',
      privacyPolicy: undefined,
    },
  });

  const onSubmit = async (data: SignUpFormData) => {
  try {
    await saveUser({ name: data.username });
    router.push({
      pathname: '/welcome',
      params: { name: data.username },
    });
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
        <TouchableOpacity style={layout.backButton} onPress={() => router.push('/')}>
          <BackArrow width={48} height={48} />
        </TouchableOpacity>

        {/* Title */}
        <Text style={styles.title}>Create your account</Text>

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
        <InputField control={control} name="username" placeholder="Username" autoCapitalize="words" />
        <InputField control={control} name="email" placeholder="Email address" keyboardType="email-address" />
        <InputField control={control} name="password" placeholder="Password" secureTextEntry />

        {/* Privacy Policy Checkbox */}
        <Controller
          control={control}
  name="privacyPolicy"
  render={({ field: { onChange, value } }) => (
    <View style={styles.privacyRow}>
      <Text style={typography.subtext}>
        I have read the{' '}
        <Text style={typography.link}>Privacy Policy</Text>
      </Text>
      <TouchableOpacity
        style={[styles.checkbox, value && styles.checkboxChecked]}
        onPress={() => onChange(value ? undefined : true)}
      >
        {value && <Text style={styles.checkmark}>✓</Text>}
      </TouchableOpacity>
    </View>
          )}
        />
        {errors.privacyPolicy && (
          <Text style={typography.errorText}>{errors.privacyPolicy.message}</Text>
        )}

        {/* Submit Button */}
        <View style={styles.buttonContainer}>
          <Button
            label="Get Started"
            onPress={handleSubmit(onSubmit)}
            variant="primary"
            disabled={!isValid}
          />
        </View>

        {/* Footer */}
        <View style={layout.footerRow}>
          <Text style={typography.label}>ALREADY HAVE AN ACCOUNT? </Text>
          <Text style={typography.labelPrimary} onPress={() => router.push('/sign-in')}>
            LOG IN
          </Text>
        </View>

      </ScrollView>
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
  privacyRow: {
    ...layout.row,
    marginTop: 4,
    marginBottom: 4,
    gap: 10,
  justifyContent: 'space-between',
  width: '100%',
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 1.5,
    borderColor: colors.textMuted,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: colors.checkboxChecked,
    borderColor: colors.checkboxChecked,
  },
  checkmark: {
    color: colors.white,
    fontSize: 12,
    fontWeight: '700',
  },
  buttonContainer: {
    marginTop: 20,
    marginBottom: 16,
  },
});