import { useState } from 'react';
import { View, FlatList, Pressable, StyleSheet } from 'react-native';
import ChatItem from '../components/ChatItem';
import initialChat from '../Data/chats.json';

const ChatList = ({ navigation }) => {
  const [chats] = useState(initialChat);

  const selectChat = (item) => {
    navigation.navigate('Single Chat', { chat: item });
  };

  return (
    <View style={styles.container}>
      <FlatList
        windowSize={4}
        data={chats}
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
});

export default ChatList;
