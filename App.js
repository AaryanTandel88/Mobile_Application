import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ChatList from './screens/ChatList.jsx';
import IndividualChat from './screens/IndividualChat.jsx';
import { ChatProvider } from './context/ChatContext.jsx';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <ChatProvider>
        <NavigationContainer>
          <Stack.Navigator
            screenOptions={{
              headerStyle: { backgroundColor: '#075E54' },
              headerTintColor: '#fff',
              headerTitleStyle: { fontWeight: 'bold' },
            }}
          >
            <Stack.Screen
              name="Chat List"
              component={ChatList}
              options={{ title: 'WhatsApp' }}
            />
            <Stack.Screen
              name="Single Chat"
              component={IndividualChat}
              options={({ route }) => ({
                title: route.params?.name || 'Chat',
              })}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </ChatProvider>
    </SafeAreaProvider>
  );
}
