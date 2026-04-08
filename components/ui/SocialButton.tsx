import { TouchableOpacity, Text, Image, StyleSheet, View } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import GoogleIcon from '@/assets/images/google.svg';

type SocialProvider = 'facebook' | 'google';

interface SocialButtonProps {
  provider: SocialProvider;
  onPress: () => void;
}

const providerConfig = {
  facebook: {
    label: 'CONTINUE WITH FACEBOOK',
    backgroundColor: '#8E97FD',
    textColor: '#FFFFFF',
    icon: <FontAwesome name="facebook" size={20} color="#FFFFFF" />,
  },
  google: {
    label: 'CONTINUE WITH GOOGLE',
    backgroundColor: '#FFFFFF',
    textColor: '#3F414E',
    icon: <GoogleIcon width={20} height={20} />,
  },
};

export default function SocialButton({ provider, onPress }: SocialButtonProps) {
  const config = providerConfig[provider];

  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.base,
        { backgroundColor: config.backgroundColor },
        provider === 'google' && styles.googleBorder,
      ]}
    >
      <View style={styles.inner}>
        <Text style={[styles.icon, { color: config.textColor }]}>
          {config.icon}
        </Text>
        <Text style={[styles.label, { color: config.textColor }]}>
          {config.label}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    width: '100%',
    paddingVertical: 16,
    borderRadius: 50,
    marginBottom: 12,
  },
  googleBorder: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  inner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  icon: {
    fontSize: 16,
    fontWeight: '700',
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
});
