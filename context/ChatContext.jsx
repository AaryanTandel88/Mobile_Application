import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import initialChats from '../Data/chats.json';

const ChatContext = createContext();
const STORAGE_KEY = '@mobile_application/chats';

export function ChatProvider({ children }) {
  const [chats, setChats] = useState(initialChats);
  const [isLoaded, setIsLoaded] = useState(false);
  const writeQueue = useRef(Promise.resolve());

  useEffect(() => {
    let active = true;
    const loadChats = async () => {
      try {
        const savedChats = await AsyncStorage.getItem(STORAGE_KEY);
        if (!active || !savedChats) return;
        const parsed = JSON.parse(savedChats);
        if (Array.isArray(parsed)) setChats(parsed);
      } catch (error) {
        console.warn('Unable to load saved chats:', error);
      } finally {
        if (active) setIsLoaded(true);
      }
    };
    loadChats();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!isLoaded) return;
    const serializedChats = JSON.stringify(chats);
    writeQueue.current = writeQueue.current
      .catch(() => {})
      .then(() => AsyncStorage.setItem(STORAGE_KEY, serializedChats))
      .catch((error) => console.warn('Unable to save chats:', error));
  }, [chats, isLoaded]);

  const markAsRead = (chatId) => {
    setChats((prev) =>
      prev.map((c) => (c.id === chatId ? { ...c, unreadCount: 0 } : c))
    );
  };

  const toggleMuted = (chatId) => {
    setChats((prev) =>
      prev.map((chat) =>
        chat.id === chatId ? { ...chat, muted: !chat.muted } : chat
      )
    );
  };

  const clearChat = (chatId) => {
    setChats((prev) =>
      prev.map((chat) =>
        chat.id === chatId ? { ...chat, messages: [], unreadCount: 0 } : chat
      )
    );
  };

  const sendMessage = (chatId, text, replyTo = null) => {
    const time = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
    const newMsg = {
      id: Date.now(),
      sender: 'me',
      text,
      time,
      status: 'read',
      replyTo,
    };
    setChats((prev) =>
      prev.map((c) =>
        c.id === chatId ? { ...c, messages: [...c.messages, newMsg] } : c
      )
    );
  };

  const sendImage = (chatId, imageUri) => {
    const time = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
    const newMsg = {
      id: Date.now(),
      sender: 'me',
      text: 'Photo',
      imageUri,
      time,
      status: 'read',
    };
    setChats((prev) =>
      prev.map((chat) =>
        chat.id === chatId ? { ...chat, messages: [...chat.messages, newMsg] } : chat
      )
    );
  };

  const receiveMessage = (chatId, text) => {
    const time = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
    setChats((prev) =>
      prev.map((c) => {
        if (c.id !== chatId) return c;
        const newMsg = {
          id: Date.now(),
          sender: c.name.split(' ')[0],
          text,
          time,
        };
        return { ...c, messages: [...c.messages, newMsg] };
      })
    );
  };

  const deleteMessage = (chatId, messageId) => {
    setChats((prev) =>
      prev.map((c) =>
        c.id === chatId
          ? { ...c, messages: c.messages.filter((m) => m.id !== messageId) }
          : c
      )
    );
  };

  const createChat = (name) => {
    const cleanName = name.trim();
    const existing = chats.find(
      (c) => c.name.toLowerCase() === cleanName.toLowerCase()
    );
    if (existing) return existing;

    const initials = cleanName
      .split(' ')
      .filter(Boolean)
      .map((w) => w[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);

    const newChat = {
      id: Date.now(),
      name: cleanName,
      avatar: initials || 'NC',
      unreadCount: 0,
      messages: [],
    };
    setChats((prev) => [newChat, ...prev]);
    return newChat;
  };

  return (
    <ChatContext.Provider
      value={{
        chats,
        isLoaded,
        setChats,
        markAsRead,
        toggleMuted,
        clearChat,
        sendMessage,
        sendImage,
        receiveMessage,
        deleteMessage,
        createChat,
      }}
    >
      {isLoaded ? children : <View style={styles.loading}><ActivityIndicator size="large" color="#075E54" /></View>}
    </ChatContext.Provider>
  );
}

const styles = StyleSheet.create({
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff' },
});

export const useChats = () => useContext(ChatContext);
