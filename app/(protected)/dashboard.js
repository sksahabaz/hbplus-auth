import { useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import UserCard from '../../src/components/UserCard';
import { useAuth } from '../../src/context/AuthContext';
import { signOutUser } from '../../src/services/authService';

export default function Dashboard() {
  const { user } = useAuth();
  const [signingOut, setSigningOut] = useState(false);

  async function handleLogout() {
    setSigningOut(true);
    try {
      await signOutUser();
    } catch (error) {
      console.log('Logout failed:', error.code);
      setSigningOut(false);
    }
  }

  return (
    <View style={styles.screen}>
      <View style={styles.card}>
        <Text style={styles.welcome}>Welcome to HB+</Text>
        <UserCard user={user} />
        <Pressable
          onPress={handleLogout}
          disabled={signingOut}
          accessibilityRole="button"
          style={({ pressed }) => [styles.logout, (pressed || signingOut) && styles.dim]}
        >
          {signingOut ? <ActivityIndicator color="#D93025" /> : <Text style={styles.logoutText}>Log out</Text>}
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, backgroundColor: '#F5F6F8' },
  card: { width: '100%', maxWidth: 400, padding: 32, borderRadius: 16, backgroundColor: '#FFFFFF', alignItems: 'center' },
  welcome: { fontSize: 14, color: '#555', marginBottom: 16 },
  logout: { marginTop: 24, width: '100%', height: 48, borderRadius: 8, borderWidth: 1, borderColor: '#D93025', alignItems: 'center', justifyContent: 'center' },
  dim: { opacity: 0.6 },
  logoutText: { color: '#D93025', fontSize: 16, fontWeight: '600' },
});
