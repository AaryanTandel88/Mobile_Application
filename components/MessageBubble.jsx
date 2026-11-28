import { View, Text, Pressable, Platform, StyleSheet } from 'react-native';

export default function MessageBubble({ message, onLongPress }) {
  const isMe = message.sender === 'me';

  return (
    <Pressable
      onLongPress={() => onLongPress?.(message)}
      style={[styles.row, isMe ? styles.rowRight : styles.rowLeft]}
    >
      <View style={[styles.bubble, isMe ? styles.bubbleMe : styles.bubbleOther]}>
        {message.replyTo && (
          <View style={styles.replyBox}>
            <Text style={styles.replySender}>{message.replyTo.sender}</Text>
            <Text style={styles.replyText} numberOfLines={1}>
              {message.replyTo.text}
            </Text>
          </View>
        )}
        <Text style={styles.text}>{message.text}</Text>
        <View style={styles.meta}>
          <Text style={styles.time}>{message.time}</Text>
          {isMe && <Text style={styles.ticks}>✓✓</Text>}
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { marginVertical: 4, flexDirection: 'row' },
  rowRight: { justifyContent: 'flex-end' },
  rowLeft: { justifyContent: 'flex-start' },
  bubble: {
    maxWidth: '78%',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.08,
        shadowRadius: 2,
      },
      android: {
        elevation: 1,
      },
    }),
  },
  bubbleMe: { backgroundColor: '#DCF8C6', borderTopRightRadius: 2 },
  bubbleOther: { backgroundColor: '#FFFFFF', borderTopLeftRadius: 2 },
  text: { fontSize: 15, color: '#111827' },
  meta: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    marginTop: 4,
    gap: 4,
  },
  time: { fontSize: 11, color: '#6b7280' },
  ticks: { fontSize: 11, color: '#34B7F1', fontWeight: 'bold' },
  replyBox: {
    borderLeftWidth: 3,
    borderLeftColor: '#075E54',
    paddingLeft: 8,
    marginBottom: 4,
    opacity: 0.85,
  },
  replySender: { fontSize: 12, fontWeight: 'bold', color: '#075E54' },
  replyText: { fontSize: 12, color: '#4b5563' },
});
