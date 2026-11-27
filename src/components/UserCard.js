import { Image, StyleSheet, Text, View } from 'react-native';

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
  avatar: { width: 80, height: 80, borderRadius: 40, marginBottom: 12 },
  fallback: { backgroundColor: '#1A73E8', alignItems: 'center', justifyContent: 'center' },
  initial: { color: '#FFFFFF', fontSize: 32, fontWeight: '700' },
  name: { fontSize: 20, fontWeight: '700' },
  email: { fontSize: 14, color: '#555', marginTop: 4 },
});
