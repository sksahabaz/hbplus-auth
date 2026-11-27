import { StyleSheet, Text, View } from 'react-native';

export default function ErrorBanner({ message }) {
  if (!message) return null;
  return (
    <View style={styles.banner} accessibilityRole="alert">
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: { marginTop: 16, width: '100%', padding: 12, borderRadius: 8, backgroundColor: '#FDECEA' },
  text: { color: '#B3261E', fontSize: 14, textAlign: 'center' },
});
