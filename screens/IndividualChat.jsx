import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useChats } from '../context/ChatContext';

const IndividualChat = ({ route }) => {
  const { chatId } = route.params;
  const { chats } = useChats();
  const chat = chats.find((c) => c.id === chatId);

  if (!chat) return null;

  return (
    <View style={styles.container}>
      <FlatList
        data={chat.messages}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <Text style={styles.msg}>
            {item.sender}: {item.text} ({item.time})
          </Text>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 12,
    backgroundColor: '#ECE5DD',
  },
  msg: {
    marginBottom: 8,
    fontSize: 15,
    color: '#111827',
  },
});

export default IndividualChat;
