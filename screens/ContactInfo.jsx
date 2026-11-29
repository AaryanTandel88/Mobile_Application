import { useLayoutEffect } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useChats } from '../context/ChatContext';

export default function ContactInfo({ route, navigation }) {
  const { chatId } = route.params;
  const { chats, toggleMuted, clearChat } = useChats();
  const chat = chats.find((item) => item.id === chatId);

  useLayoutEffect(() => {
    navigation.setOptions({ title: 'Contact Info' });
  }, [navigation]);

  if (!chat) return null;

  const confirmClearChat = () => {
    Alert.alert('Clear chat?', `Delete all messages with ${chat.name}?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Clear chat',
        style: 'destructive',
        onPress: () => {
          clearChat(chatId);
          navigation.goBack();
        },
      },
    ]);
  };

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content}>
      <View style={styles.profile}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{chat.avatar}</Text>
        </View>
        <Text style={styles.name}>{chat.name}</Text>
        <Text style={styles.subtitle}>Contact</Text>
      </View>

      <View style={styles.card}>
        <View style={styles.row}>
          <View style={styles.rowIcon}><Ionicons name="notifications-off-outline" size={22} color="#075E54" /></View>
          <View style={styles.rowCopy}>
            <Text style={styles.rowTitle}>Mute notifications</Text>
            <Text style={styles.rowDetail}>{chat.muted ? 'Muted' : 'Notifications are on'}</Text>
          </View>
          <Switch
            accessibilityLabel="Mute notifications"
            value={Boolean(chat.muted)}
            onValueChange={() => toggleMuted(chatId)}
            trackColor={{ false: '#D1D5DB', true: '#8BD4B3' }}
            thumbColor={chat.muted ? '#075E54' : '#F9FAFB'}
          />
        </View>
      </View>

      <View style={styles.card}>
        <Pressable
          accessibilityRole="button"
          onPress={confirmClearChat}
          style={({ pressed }) => [styles.row, pressed && styles.pressed]}
        >
          <View style={[styles.rowIcon, styles.dangerIcon]}><Ionicons name="trash-outline" size={22} color="#B42318" /></View>
          <View style={styles.rowCopy}>
            <Text style={styles.dangerTitle}>Clear chat</Text>
            <Text style={styles.rowDetail}>Remove all messages from this conversation</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#F3F4F6' },
  content: { paddingBottom: 28 },
  profile: { alignItems: 'center', backgroundColor: '#fff', paddingVertical: 32, marginBottom: 16 },
  avatar: { width: 112, height: 112, borderRadius: 56, backgroundColor: '#128C7E', alignItems: 'center', justifyContent: 'center', marginBottom: 16 },
  avatarText: { color: '#fff', fontSize: 34, fontWeight: '700' },
  name: { fontSize: 22, fontWeight: '700', color: '#111827' },
  subtitle: { color: '#6B7280', marginTop: 4 },
  card: { backgroundColor: '#fff', marginHorizontal: 16, marginBottom: 12, borderRadius: 12, overflow: 'hidden' },
  row: { minHeight: 76, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12 },
  rowIcon: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#E6F4EF', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  dangerIcon: { backgroundColor: '#FEECEB' },
  rowCopy: { flex: 1, paddingRight: 8 },
  rowTitle: { fontSize: 16, fontWeight: '600', color: '#111827' },
  rowDetail: { fontSize: 13, color: '#6B7280', marginTop: 3 },
  dangerTitle: { fontSize: 16, fontWeight: '600', color: '#B42318' },
  pressed: { backgroundColor: '#F9FAFB' },
});
