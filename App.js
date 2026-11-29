import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import ChatList from './screens/ChatList.jsx';
import StatusScreen from './screens/StatusScreen.jsx';
import CallsScreen from './screens/CallsScreen.jsx';
import IndividualChat from './screens/IndividualChat.jsx';
import ContactInfo from './screens/ContactInfo.jsx';
import { ChatProvider } from './context/ChatContext.jsx';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerStyle: { backgroundColor: '#075E54' },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: 'bold' },
        tabBarActiveTintColor: '#075E54',
        tabBarInactiveTintColor: '#6b7280',
        tabBarIcon: ({ color, size }) => {
          const icons = {
            Chats: 'chatbubbles',
            Status: 'disc',
            Calls: 'call',
          };
          return <Ionicons name={icons[route.name]} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name="Chats"
        component={ChatList}
        options={{ title: 'WhatsApp' }}
      />
      <Tab.Screen name="Status" component={StatusScreen} />
      <Tab.Screen name="Calls" component={CallsScreen} />
    </Tab.Navigator>
  );
}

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
              name="Main"
              component={MainTabs}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Single Chat"
              component={IndividualChat}
              options={({ route }) => ({
                title: route.params?.name || 'Chat',
              })}
            />
            <Stack.Screen
              name="Contact Info"
              component={ContactInfo}
              options={{ title: 'Contact Info' }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </ChatProvider>
    </SafeAreaProvider>
  );
}
