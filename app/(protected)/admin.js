import { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Redirect, useRouter } from 'expo-router';
import ErrorBanner from '../../src/components/ErrorBanner';
import RoleBadge from '../../src/components/RoleBadge';
import { useAuth } from '../../src/context/AuthContext';
import { listUsers } from '../../src/services/userService';
import { colors, font, layout, radius, spacing } from '../../src/config/theme';

function formatDate(timestamp) {
  return timestamp ? timestamp.toDate().toLocaleString() : '—';
}

export default function AdminPanel() {
  const { isAdmin } = useAuth();
  const router = useRouter();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!isAdmin) return;
    listUsers()
      .then(setUsers)
      .catch(() => setError('Could not load users. Please try again.'))
      .finally(() => setLoading(false));
  }, [isAdmin]);

  // Role guard: only admins can open this page, even by typing /admin.
  if (!isAdmin) return <Redirect href="/dashboard" />;

  return (
    <ScrollView contentContainerStyle={[layout.screen, styles.screen]}>
      <View style={[layout.card, styles.card]}>
        <Pressable onPress={() => router.replace('/dashboard')} accessibilityRole="button">
          <Text style={styles.back}>← Back to dashboard</Text>
        </Pressable>

        <View style={styles.header}>
          <Text style={styles.title}>Admin panel</Text>
          {!loading && <Text style={styles.count}>{users.length} staff</Text>}
        </View>
        <Text style={styles.subtitle}>Everyone who has signed in to HB+.</Text>

        <ErrorBanner message={error} />
        {loading && <ActivityIndicator style={styles.spinner} color={colors.primary} />}

        <View style={styles.list}>
          {users.map((member) => {
            const name = member.name || 'HB+ member';
            return (
              <View key={member.id} style={styles.row}>
                <View style={styles.avatar}>
                  <Text style={styles.initial}>{name.charAt(0).toUpperCase()}</Text>
                </View>
                <View style={styles.rowText}>
                  <Text style={styles.name} numberOfLines={1}>{name}</Text>
                  <Text style={styles.email} numberOfLines={1}>{member.email}</Text>
                  <Text style={styles.meta}>Last login: {formatDate(member.lastLoginAt)}</Text>
                </View>
                <RoleBadge role={member.role} />
              </View>
            );
          })}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { justifyContent: 'flex-start' },
  card: { maxWidth: 640 },
  back: { color: colors.accent, fontSize: font.body, fontWeight: '500', marginBottom: spacing.lg },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { fontSize: font.title, fontWeight: '700', color: colors.text },
  count: { fontSize: font.small, fontWeight: '600', color: colors.muted },
  subtitle: { fontSize: font.body, color: colors.muted, marginTop: spacing.xs },
  spinner: { marginVertical: spacing.xl },
  list: { marginTop: spacing.lg },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: spacing.md, borderTopWidth: 1, borderTopColor: colors.border },
  avatar: { width: 40, height: 40, borderRadius: radius.pill, backgroundColor: colors.neutralSoft, alignItems: 'center', justifyContent: 'center', marginRight: spacing.md },
  initial: { fontSize: font.regular, fontWeight: '700', color: colors.text },
  rowText: { flex: 1, marginRight: spacing.md },
  name: { fontSize: font.regular, fontWeight: '600', color: colors.text },
  email: { fontSize: font.body, color: colors.muted, marginTop: 2 },
  meta: { fontSize: font.small, color: colors.subtle, marginTop: 2 },
});
