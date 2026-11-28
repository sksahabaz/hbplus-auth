import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { colors } from '../config/theme';

export default function LoadingScreen() {
  return (
    <View style={styles.screen} accessibilityLabel="Loading">
      <ActivityIndicator size="large" color={colors.primary} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background },
});
