import { View, Text, FlatList, StyleSheet } from 'react-native';

const IndividualChat = ({ route }) => {
  const { chat } = route.params;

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
