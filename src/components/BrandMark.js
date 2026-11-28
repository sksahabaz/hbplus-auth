import { StyleSheet, Text, View } from 'react-native';
import { colors, radius } from '../config/theme';

export default function BrandMark({ size = 48 }) {
  return (
    <View style={[styles.mark, { width: size, height: size, borderRadius: size * 0.3 }]}>
      <Text style={[styles.text, { fontSize: size * 0.34 }]}>HB+</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  mark: { backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', borderRadius: radius.md },
  text: { color: colors.onPrimary, fontWeight: '800', letterSpacing: 0.5 },
});
