import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';

export default function GoogleSignInButton({ onPress, loading = false, disabled = false }) {
  const isDisabled = disabled || loading;
  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      accessibilityRole="button"
      style={({ pressed }) => [styles.button, (pressed || isDisabled) && styles.dim]}
    >
      {loading ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.text}>Sign in with Google</Text>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { marginTop: 24, width: '100%', height: 48, borderRadius: 8, backgroundColor: '#1A73E8', alignItems: 'center', justifyContent: 'center' },
  dim: { opacity: 0.6 },
  text: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
});