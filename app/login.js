import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Redirect } from 'expo-router';
import GoogleSignInButton from '../src/components/GoogleSignInButton';
import ErrorBanner from '../src/components/ErrorBanner';
import LoadingScreen from '../src/components/LoadingScreen';
import { useAuth } from '../src/context/AuthContext';
import { signInWithGoogle } from '../src/services/authService';
import { getAuthErrorMessage } from '../src/utils/authErrors';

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
    <View style={styles.screen}>
      <View style={styles.card}>
        <Text style={styles.title}>HB+</Text>
        <Text style={styles.subtitle}>
          Sign in with your @hbplus.fit Google account
        </Text>
        <GoogleSignInButton onPress={handleSignIn} loading={loading} />
        <ErrorBanner message={error} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, backgroundColor: '#F5F6F8' },
  card: { width: '100%', maxWidth: 400, padding: 32, borderRadius: 16, backgroundColor: '#FFFFFF', alignItems: 'center' },
  title: { fontSize: 32, fontWeight: '700', marginBottom: 8 },
  subtitle: { fontSize: 15, color: '#555', textAlign: 'center' },
});
