import { useState, useMemo } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  Pressable,
  Modal,
  Platform,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ChatItem from '../components/ChatItem';
import { useChats } from '../context/ChatContext';

const ChatList = ({ navigation }) => {
  const { chats, markAsRead, createChat } = useChats();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all'); // 'all' | 'unread'
  const [modalVisible, setModalVisible] = useState(false);
  const [newName, setNewName] = useState('');

  const unreadChatsCount = useMemo(
    () => chats.filter((c) => c.unreadCount > 0).length,
    [chats]
  );

  const filteredChats = useMemo(() => {
    return chats.filter((chat) => {
      if (filter === 'unread' && chat.unreadCount === 0) return false;
      if (!query.trim()) return true;
      const q = query.toLowerCase();
      const lastMsg = chat.messages[chat.messages.length - 1]?.text || '';
      return (
        chat.name.toLowerCase().includes(q) ||
        lastMsg.toLowerCase().includes(q)
      );
    });
  }, [chats, query, filter]);

  const selectChat = (item) => {
    markAsRead(item.id);
    navigation.navigate('Single Chat', { chatId: item.id, name: item.name });
  };

  const handleCreateChat = () => {
    if (!newName.trim()) return;
    const chat = createChat(newName);
    setNewName('');
    setModalVisible(false);
    navigation.navigate('Single Chat', { chatId: chat.id, name: chat.name });
  };

  return (
    <View style={styles.container}>
      <View style={styles.searchWrap}>
        <TextInput
          style={styles.search}
          placeholder="Search chats..."
          placeholderTextColor="#6b7280"
          value={query}
          onChangeText={setQuery}
        />
        {query.length > 0 && (
          <Pressable style={styles.clearBtn} onPress={() => setQuery('')}>
            <Text style={styles.clearText}>✕</Text>
          </Pressable>
        )}
      </View>

      <View style={styles.chips}>
        {[
          { key: 'all', label: 'All' },
          {
            key: 'unread',
            label: unreadChatsCount > 0 ? `Unread (${unreadChatsCount})` : 'Unread',
          },
        ].map((tab) => (
          <Pressable
            key={tab.key}
            style={[styles.chip, filter === tab.key && styles.chipActive]}
            onPress={() => setFilter(tab.key)}
          >
            <Text
              style={[
                styles.chipText,
                filter === tab.key && styles.chipTextActive,
              ]}
            >
              {tab.label}
            </Text>
          </Pressable>
        ))}
      </View>

      <FlatList
        windowSize={4}
        data={filteredChats}
        renderItem={({ item }) => (
          <Pressable
            android_ripple={{ color: '#e5e7eb' }}
            style={({ pressed }) => [
              Platform.OS === 'ios' && pressed && styles.rowPressed,
            ]}
            onPress={() => selectChat(item)}
          >
            <ChatItem chat={item} />
          </Pressable>
        )}
        ListEmptyComponent={
          <View style={styles.emptyWrap}>
            <Text style={styles.emptyTitle}>No chats found</Text>
            <Text style={styles.emptySub}>
              {filter === 'unread'
                ? 'You are all caught up on unread messages.'
                : 'Try searching for a different contact or message.'}
            </Text>
          </View>
        }
        keyExtractor={(item) => String(item.id)}
      />

      <Pressable
        style={styles.fab}
        onPress={() => setModalVisible(true)}
      >
        <Ionicons name="chatbubble-ellipses" size={24} color="#fff" />
      </Pressable>

      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Start New Chat</Text>
            <TextInput
              style={styles.modalInput}
              placeholder="Enter contact name..."
              placeholderTextColor="#6b7280"
              value={newName}
              onChangeText={setNewName}
              autoFocus
            />
            <View style={styles.modalActions}>
              <Pressable
                style={styles.modalCancel}
                onPress={() => {
                  setNewName('');
                  setModalVisible(false);
                }}
              >
                <Text style={styles.modalCancelText}>Cancel</Text>
              </Pressable>
              <Pressable style={styles.modalStart} onPress={handleCreateChat}>
                <Text style={styles.modalStartText}>Start Chat</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    margin: 12,
    marginBottom: 8,
    backgroundColor: '#f3f4f6',
    borderRadius: 20,
    paddingHorizontal: 14,
  },
  search: {
    flex: 1,
    paddingVertical: 9,
    fontSize: 15,
    color: '#111827',
  },
  clearBtn: {
    paddingLeft: 8,
    paddingVertical: 4,
  },
  clearText: {
    fontSize: 14,
    color: '#6b7280',
    fontWeight: 'bold',
  },
  chips: {
    flexDirection: 'row',
    paddingHorizontal: 12,
    paddingBottom: 8,
    gap: 8,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: '#f3f4f6',
  },
  chipActive: {
    backgroundColor: '#DCF8C6',
  },
  chipText: {
    fontSize: 13,
    color: '#4b5563',
    fontWeight: '600',
  },
  chipTextActive: {
    color: '#075E54',
  },
  rowPressed: {
    backgroundColor: '#f3f4f6',
  },
  emptyWrap: {
    alignItems: 'center',
    paddingTop: 64,
    paddingHorizontal: 24,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 6,
  },
  emptySub: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#25D366',
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
      },
      android: {
        elevation: 5,
      },
    }),
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    padding: 24,
  },
  modalCard: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 20,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 12,
  },
  modalInput: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    marginBottom: 16,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
  },
  modalCancel: {
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  modalCancelText: {
    color: '#6b7280',
    fontWeight: '600',
  },
  modalStart: {
    backgroundColor: '#075E54',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
  },
  modalStartText: {
    color: '#fff',
    fontWeight: '600',
  },
});

export default ChatList;
