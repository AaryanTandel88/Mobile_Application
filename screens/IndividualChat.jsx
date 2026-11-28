import { useState, useRef, useLayoutEffect, useEffect } from 'react';
import * as Haptics from 'expo-haptics';
import {
  View,
  Text,
  FlatList,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
} from 'react-native';
import { useChats } from '../context/ChatContext';
import MessageBubble from '../components/MessageBubble';

const AUTO_REPLIES = [
  'Got it! 👍',
  'Sounds good to me!',
  'Let me check and get back to you.',
  'Haha nice 😄',
  'Sure, works for me!',
];

const IndividualChat = ({ route, navigation }) => {
  const { chatId } = route.params;
  const { chats, sendMessage, receiveMessage } = useChats();
  const [text, setText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const listRef = useRef(null);
  const replyTimerRef = useRef(null);

  const chat = chats.find((c) => c.id === chatId);

  useEffect(() => {
    return () => {
      if (replyTimerRef.current) clearTimeout(replyTimerRef.current);
    };
  }, []);

  useLayoutEffect(() => {
    if (!chat) return;
    navigation.setOptions({
      headerTitle: () => (
        <View style={styles.headerTitle}>
          <View style={styles.headerAvatar}>
            <Text style={styles.headerAvatarText}>{chat.avatar}</Text>
          </View>
          <View>
            <Text style={styles.headerName}>{chat.name}</Text>
            <Text style={styles.headerStatus}>
              {isTyping ? 'typing...' : 'online'}
            </Text>
          </View>
        </View>
      ),
    });
  }, [navigation, chat?.name, chat?.avatar, isTyping]);

  if (!chat) return null;

  const handleSend = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    sendMessage(chatId, trimmed);
    setText('');
    setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 100);

    if (replyTimerRef.current) clearTimeout(replyTimerRef.current);
    setIsTyping(true);
    replyTimerRef.current = setTimeout(() => {
      const reply =
        AUTO_REPLIES[Math.floor(Math.random() * AUTO_REPLIES.length)];
      receiveMessage(chatId, reply);
      setIsTyping(false);
      setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 100);
    }, 1200);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={90}
    >
      <FlatList
        ref={listRef}
        data={chat.messages}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => <MessageBubble message={item} />}
      />

      <View style={styles.inputBar}>
        <TextInput
          style={styles.input}
          placeholder="Message"
          value={text}
          onChangeText={setText}
          multiline
        />
        <Pressable style={styles.sendBtn} onPress={handleSend}>
          <Text style={styles.sendText}>Send</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#ECE5DD' },
  list: { padding: 12 },
  headerTitle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  headerAvatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#128C7E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerAvatarText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 13,
  },
  headerName: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  headerStatus: {
    color: '#D1FAE5',
    fontSize: 12,
  },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    backgroundColor: '#F0F0F0',
  },
  input: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
    fontSize: 15,
    maxHeight: 100,
  },
  sendBtn: {
    marginLeft: 8,
    backgroundColor: '#075E54',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  sendText: { color: '#fff', fontWeight: '600' },
});

export default IndividualChat;
