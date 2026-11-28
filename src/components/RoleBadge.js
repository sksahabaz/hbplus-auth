import { StyleSheet, Text, View } from 'react-native';
import { colors, font, radius, spacing } from '../config/theme';

export default function RoleBadge({ role }) {
  const isAdmin = role === 'admin';
  return (
    <View style={[styles.badge, isAdmin && styles.admin]}>
      <Text style={[styles.text, isAdmin && styles.adminText]}>{isAdmin ? 'Admin' : 'User'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: { paddingHorizontal: spacing.md, paddingVertical: spacing.xs, borderRadius: radius.pill, backgroundColor: colors.neutralSoft },
  admin: { backgroundColor: colors.accentSoft },
  text: { fontSize: font.small, fontWeight: '600', color: colors.muted },
  adminText: { color: colors.accent },
});
