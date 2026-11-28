import { StyleSheet, Text, View } from 'react-native';
import { colors, font, radius, spacing } from '../config/theme';

export default function ErrorBanner({ message }) {
  if (!message) return null;
  return (
    <View style={styles.banner} accessibilityRole="alert">
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    marginTop: spacing.lg,
    width: '100%',
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: '#FECACA',
    backgroundColor: colors.dangerSoft,
  },
  text: { color: colors.danger, fontSize: font.body, textAlign: 'center', lineHeight: 20 },
});
