import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Redirect } from 'expo-router';
import BrandMark from '../src/components/BrandMark';
import GoogleSignInButton from '../src/components/GoogleSignInButton';
import ErrorBanner from '../src/components/ErrorBanner';
import LoadingScreen from '../src/components/LoadingScreen';
import { useAuth } from '../src/context/AuthContext';
import { signInWithGoogle } from '../src/services/authService';
import { getAuthErrorMessage } from '../src/utils/authErrors';
import { ALLOWED_DOMAIN } from '../src/config/constants';
import { colors, font, layout, spacing } from '../src/config/theme';

export default function LoginScreen() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { user, loading: authLoading } = useAuth();

  async function handleSignIn() {
    setLoading(true);
    setError(null);
    try {
      await signInWithGoogle();
    } catch (err) {
      setError(getAuthErrorMessage(err.code));
    } finally {
      setLoading(false);
    }
  }

  if (authLoading) return <LoadingScreen />;
  if (user) return <Redirect href="/dashboard" />;

  return (
    <ScrollView contentContainerStyle={layout.screen}>
      <View style={layout.card}>
        <BrandMark />
        <Text style={styles.title}>Welcome back</Text>
        <Text style={styles.subtitle}>
          Sign in with your @{ALLOWED_DOMAIN} Google account to continue.
        </Text>
        <GoogleSignInButton onPress={handleSignIn} loading={loading} />
        <ErrorBanner message={error} />
        <View style={styles.divider} />
        <Text style={styles.footer}>Access is limited to HB+ staff accounts.</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: font.display, fontWeight: '700', color: colors.text, marginTop: spacing.xl },
  subtitle: { fontSize: font.body, color: colors.muted, marginTop: spacing.sm, lineHeight: 20 },
  divider: { height: 1, backgroundColor: colors.border, marginTop: spacing.xl },
  footer: { fontSize: font.small, color: colors.subtle, marginTop: spacing.lg, textAlign: 'center' },
});
