import { View, FlatList, Pressable, StyleSheet } from 'react-native';
import ChatItem from '../components/ChatItem';
import { useChats } from '../context/ChatContext';

const ChatList = ({ navigation }) => {
  const { chats, markAsRead } = useChats();

  const selectChat = (item) => {
    markAsRead(item.id);
    navigation.navigate('Single Chat', { chatId: item.id, name: item.name });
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
