import { useState, useMemo } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  Pressable,
  StyleSheet,
} from 'react-native';
import ChatItem from '../components/ChatItem';
import { useChats } from '../context/ChatContext';

const ChatList = ({ navigation }) => {
  const { chats, markAsRead } = useChats();
  const [query, setQuery] = useState('');

  const filteredChats = useMemo(() => {
    if (!query.trim()) return chats;
    const q = query.toLowerCase();
    return chats.filter((chat) => {
      const lastMsg = chat.messages[chat.messages.length - 1]?.text || '';
      return (
        chat.name.toLowerCase().includes(q) ||
        lastMsg.toLowerCase().includes(q)
      );
    });
  }, [chats, query]);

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

      <FlatList
        windowSize={4}
        data={filteredChats}
        renderItem={({ item }) => (
          <Pressable onPress={() => selectChat(item)}>
            <ChatItem chat={item} />
          </Pressable>
        )}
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
});

export default ChatList;
