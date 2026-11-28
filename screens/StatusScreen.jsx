import { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Pressable,
  Modal,
  StyleSheet,
} from 'react-native';
import { useChats } from '../context/ChatContext';

const STATUS_QUOTES = [
  'Building a React Native chat app 🚀',
  'Coffee first, code later ☕',
  'At the gym 💪',
  'Available for a quick call',
  'Working on the UI today ✨',
  'Weekend vibes 🌴',
];

export default function StatusScreen() {
  const { chats } = useChats();
  const [activeStatus, setActiveStatus] = useState(null);

  return (
    <View style={styles.container}>
      <Pressable
        style={styles.myRow}
        onPress={() =>
          setActiveStatus({
            name: 'My Status',
            text: 'Hey there! I am using WhatsApp.',
            time: 'Just now',
          })
        }
      >
        <View style={styles.myAvatar}>
          <Text style={styles.avatarText}>ME</Text>
        </View>
        <View>
          <Text style={styles.name}>My Status</Text>
          <Text style={styles.time}>Tap to preview your status</Text>
        </View>
      </Pressable>

      <Text style={styles.section}>Recent Updates</Text>
      <FlatList
        data={chats.slice(0, 6)}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item, index }) => {
          const quote = STATUS_QUOTES[index % STATUS_QUOTES.length];
          return (
            <Pressable
              style={styles.row}
              onPress={() =>
                setActiveStatus({
                  name: item.name,
                  text: quote,
                  time: 'Today, 10:30 AM',
                })
              }
            >
              <View style={styles.ring}>
                <Text style={styles.avatarText}>{item.avatar}</Text>
              </View>
              <View>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.time}>Today, 10:30 AM</Text>
              </View>
            </Pressable>
          );
        }}
      />

      <Modal visible={!!activeStatus} transparent animationType="fade">
        <Pressable style={styles.modal} onPress={() => setActiveStatus(null)}>
          <Text style={styles.modalName}>{activeStatus?.name}</Text>
          <Text style={styles.modalTime}>{activeStatus?.time}</Text>
          <Text style={styles.modalText}>{activeStatus?.text}</Text>
          <Text style={styles.modalHint}>Tap anywhere to close</Text>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 14 },
  myRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: 14,
    marginBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
    gap: 12,
  },
  myAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#075E54',
    alignItems: 'center',
    justifyContent: 'center',
  },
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
  modal: {
    flex: 1,
    backgroundColor: '#075E54',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modalName: { color: '#D1FAE5', fontSize: 19, fontWeight: 'bold' },
  modalTime: { color: '#A7F3D0', fontSize: 12, marginTop: 4, marginBottom: 24 },
  modalText: { color: '#fff', fontSize: 22, textAlign: 'center', lineHeight: 30 },
  modalHint: { color: '#A7F3D0', marginTop: 40, fontSize: 12 },
});
