import { useState, useRef, useLayoutEffect, useEffect } from 'react';
import * as Haptics from 'expo-haptics';
import * as Clipboard from 'expo-clipboard';
import {
  View,
  Text,
  FlatList,
  TextInput,
  Pressable,
  Alert,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
} from 'react-native';
import { useChats } from '../context/ChatContext';
import MessageBubble from '../components/MessageBubble';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const AUTO_REPLIES = [
  'Got it! 👍',
  'Sounds good to me!',
  'Let me check and get back to you.',
  'Haha nice 😄',
  'Sure, works for me!',
];

const IndividualChat = ({ route, navigation }) => {
  const { chatId } = route.params;
  const insets = useSafeAreaInsets();
  const { chats, sendMessage, sendImage, receiveMessage, deleteMessage } = useChats();
  const [text, setText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [replyTo, setReplyTo] = useState(null);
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
      headerRight: () => (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Open contact info"
          hitSlop={10}
          onPress={() => navigation.navigate('Contact Info', { chatId })}
        >
          <Ionicons name="information-circle-outline" size={26} color="#fff" />
        </Pressable>
      ),
    });
  }, [navigation, chat?.name, chat?.avatar, isTyping]);

  if (!chat) return null;

  const handleLongPress = (msg) => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
    Alert.alert('Message Options', msg.text, [
      {
        text: 'Reply',
        onPress: () => setReplyTo({ sender: msg.sender, text: msg.text }),
      },
      {
        text: 'Copy',
        onPress: () => Clipboard.setStringAsync(msg.text),
      },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => deleteMessage(chatId, msg.id),
      },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  const handleSend = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    sendMessage(chatId, trimmed, replyTo);
    setText('');
    setReplyTo(null);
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

  const handlePickImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: false,
        quality: 0.85,
      });
      if (!result.canceled && result.assets?.[0]?.uri) {
        sendImage(chatId, result.assets[0].uri);
        setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 100);
      }
    } catch {
      Alert.alert('Unable to open photos', 'Please try selecting an image again.');
    }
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
        renderItem={({ item }) => (
          <MessageBubble message={item} onLongPress={handleLongPress} />
        )}
      />

      {replyTo && (
        <View style={styles.replyBanner}>
          <View style={{ flex: 1 }}>
            <Text style={styles.replyBannerSender}>{replyTo.sender}</Text>
            <Text numberOfLines={1} style={styles.replyBannerText}>
              {replyTo.text}
            </Text>
          </View>
          <Pressable onPress={() => setReplyTo(null)}>
            <Text style={styles.replyBannerClose}>✕</Text>
          </Pressable>
        </View>
      )}

      <View
        style={[
          styles.inputBar,
          { paddingBottom: Math.max(insets.bottom, Platform.OS === 'android' ? 48 : 8) },
        ]}
      >
        <Pressable
          style={styles.attachBtn}
          onPress={handlePickImage}
          accessibilityRole="button"
          accessibilityLabel="Attach image"
        >
          <Ionicons name="add-circle" size={30} color="#075E54" />
        </Pressable>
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
  replyBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#E5E7EB',
    borderLeftWidth: 4,
    borderLeftColor: '#075E54',
  },
  replyBannerSender: {
    fontWeight: 'bold',
    color: '#075E54',
    fontSize: 12,
  },
  replyBannerText: {
    fontSize: 13,
    color: '#374151',
  },
  replyBannerClose: {
    fontWeight: 'bold',
    paddingHorizontal: 8,
    fontSize: 15,
    color: '#4b5563',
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
  attachBtn: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 4,
  },
  sendBtn: {
    marginLeft: 8,
    backgroundColor: '#075E54',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    minHeight: 44,
    justifyContent: 'center',
  },
  sendText: { color: '#fff', fontWeight: '600' },
});

export default IndividualChat;
