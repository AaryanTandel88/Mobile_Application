import { View, Text, FlatList, Pressable, Alert, Platform, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useChats } from '../context/ChatContext';

export default function CallsScreen() {
  const { chats } = useChats();

  const handleCall = (name) => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    Alert.alert('Calling...', `Starting voice call with ${name}`);
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={chats.slice(0, 8)}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item, index }) => {
          const missed = index % 3 === 0;
          return (
            <View style={styles.row}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{item.avatar}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.name, missed && { color: '#dc2626' }]}>
                  {item.name}
                </Text>
                <View style={styles.subRow}>
                  <Ionicons
                    name={missed ? 'arrow-down-left' : 'arrow-up-right'}
                    size={14}
                    color={missed ? '#dc2626' : '#16a34a'}
                  />
                  <Text style={styles.time}>
                    {missed ? 'Missed call • Today' : 'Outgoing • Yesterday'}
                  </Text>
                </View>
              </View>
              <Pressable
                style={styles.callBtn}
                onPress={() => handleCall(item.name)}
              >
                <Ionicons name="call" size={20} color="#075E54" />
              </Pressable>
            </View>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
    gap: 12,
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#2563eb',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: '#fff', fontWeight: 'bold' },
  name: { fontSize: 16, fontWeight: '600', color: '#111827' },
  subRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 2 },
  time: { fontSize: 13, color: '#6b7280' },
  callBtn: { padding: 8, borderRadius: 20 },
});
