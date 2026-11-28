import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useChats } from '../context/ChatContext';

export default function StatusScreen() {
  const { chats } = useChats();

  return (
    <View style={styles.container}>
      <Text style={styles.section}>Recent Updates</Text>
      <FlatList
        data={chats.slice(0, 6)}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <View style={styles.ring}>
              <Text style={styles.avatarText}>{item.avatar}</Text>
            </View>
            <View>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.time}>Today, 10:30 AM</Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 14 },
  section: { fontSize: 13, fontWeight: '700', color: '#6b7280', marginBottom: 10 },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, gap: 12 },
  ring: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 2.5,
    borderColor: '#25D366',
    backgroundColor: '#128C7E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: '#fff', fontWeight: 'bold' },
  name: { fontSize: 16, fontWeight: '600', color: '#111827' },
  time: { fontSize: 13, color: '#6b7280', marginTop: 2 },
});
