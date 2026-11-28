import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, font, layout, spacing } from '../config/theme';

export default function GoogleSignInButton({ onPress, loading = false, disabled = false }) {
  const isDisabled = disabled || loading;
  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityLabel="Continue with Google"
      style={({ pressed }) => [layout.secondaryButton, styles.button, (pressed || isDisabled) && layout.pressed]}
    >
      {loading ? (
        <ActivityIndicator color={colors.text} />
      ) : (
        <View style={styles.row}>
          <Text style={styles.logo}>G</Text>
          <Text style={styles.text}>Continue with Google</Text>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { marginTop: spacing.xl },
  row: { flexDirection: 'row', alignItems: 'center' },
  logo: { fontSize: 18, fontWeight: '800', color: '#4285F4', marginRight: spacing.md },
  text: { fontSize: font.regular, fontWeight: '600', color: colors.text },
});
