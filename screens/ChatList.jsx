import { useState, useMemo } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  Pressable,
  Platform,
  StyleSheet,
} from 'react-native';
import ChatItem from '../components/ChatItem';
import { useChats } from '../context/ChatContext';

const ChatList = ({ navigation }) => {
  const { chats, markAsRead } = useChats();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all'); // 'all' | 'unread'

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
});

export default ChatList;
