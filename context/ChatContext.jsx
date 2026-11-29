import { createContext, useContext, useState } from 'react';
import initialChats from '../Data/chats.json';

const ChatContext = createContext();

export function ChatProvider({ children }) {
  const [chats, setChats] = useState(initialChats);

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
      {children}
    </ChatContext.Provider>
  );
}

export const useChats = () => useContext(ChatContext);
