import { Image, StyleSheet, Text, View } from 'react-native';
import { colors, font, spacing } from '../config/theme';

export default function UserCard({ user }) {
  const name = user.displayName || 'HB+ member';
  return (
    <View style={styles.card}>
      {user.photoURL ? (
        <Image source={{ uri: user.photoURL }} style={styles.avatar} />
      ) : (
        <View style={[styles.avatar, styles.fallback]}>
          <Text style={styles.initial}>{name.charAt(0).toUpperCase()}</Text>
        </View>
      )}
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.email}>{user.email}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { alignItems: 'center' },
  avatar: { width: 72, height: 72, borderRadius: 36, marginBottom: spacing.md, borderWidth: 3, borderColor: colors.neutralSoft },
  fallback: { backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  initial: { color: colors.onPrimary, fontSize: 28, fontWeight: '700' },
  name: { fontSize: 20, fontWeight: '700', color: colors.text },
  email: { fontSize: font.body, color: colors.muted, marginTop: spacing.xs },
});
