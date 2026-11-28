import { useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import BrandMark from '../../src/components/BrandMark';
import RoleBadge from '../../src/components/RoleBadge';
import UserCard from '../../src/components/UserCard';
import { useAuth } from '../../src/context/AuthContext';
import { signOutUser } from '../../src/services/authService';
import { colors, font, layout, spacing } from '../../src/config/theme';

export default function Dashboard() {
  const { user, role, isAdmin } = useAuth();
  const router = useRouter();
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
    <ScrollView contentContainerStyle={layout.screen}>
      <View style={layout.card}>
        <View style={styles.header}>
          <BrandMark size={36} />
          <RoleBadge role={role} />
        </View>

        <Text style={styles.welcome}>Welcome to HB+</Text>
        <UserCard user={user} />

        <View style={styles.actions}>
          {isAdmin && (
            <Pressable
              onPress={() => router.push('/admin')}
              accessibilityRole="button"
              style={({ pressed }) => [layout.primaryButton, pressed && layout.pressed]}
            >
              <Text style={styles.primaryText}>Open admin panel</Text>
            </Pressable>
          )}

          <Pressable
            onPress={handleLogout}
            disabled={signingOut}
            accessibilityRole="button"
            style={({ pressed }) => [layout.secondaryButton, styles.logout, (pressed || signingOut) && layout.pressed]}
          >
            {signingOut ? <ActivityIndicator color={colors.danger} /> : <Text style={styles.logoutText}>Log out</Text>}
          </Pressable>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  welcome: { fontSize: font.body, color: colors.muted, textAlign: 'center', marginTop: spacing.xl, marginBottom: spacing.lg },
  actions: { marginTop: spacing.xl, gap: spacing.md },
  primaryText: { color: colors.onPrimary, fontSize: font.regular, fontWeight: '600' },
  logout: { borderColor: '#FECACA' },
  logoutText: { color: colors.danger, fontSize: font.regular, fontWeight: '600' },
});
