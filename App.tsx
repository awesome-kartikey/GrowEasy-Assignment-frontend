import './global.css';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { AuthProvider, useAuth } from './src/context/AuthContext';
import LoginScreen from './src/screens/LoginScreen';
import SignupScreen from './src/screens/SignupScreen';
import HomeScreen from './src/screens/HomeScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import Toast from 'react-native-toast-message';
import { ActivityIndicator, View } from 'react-native';
import { RootStackParamList } from './src/types';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator();

const AuthStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Login" component={LoginScreen} />
    <Stack.Screen name="Signup" component={SignupScreen} />
  </Stack.Navigator>
);

const DashboardTabs = () => (
  <Tab.Navigator
    screenOptions={{
      headerShown: true,
      tabBarActiveTintColor: '#2563EB',
      tabBarInactiveTintColor: '#9CA3AF',
      tabBarStyle: {
        borderTopWidth: 0,
        elevation: 5,
        shadowOpacity: 0.1,
        shadowRadius: 10,
        height: 60,
        paddingBottom: 10,
      },
      headerStyle: {
        backgroundColor: '#F9FAFB',
        elevation: 0,
        shadowOpacity: 0,
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB',
      },
      headerTitleStyle: {
        fontWeight: 'bold',
        fontSize: 20,
        color: '#1F2937',
      },
    }}
  >
    <Tab.Screen 
      name="Home" 
      component={HomeScreen} 
      options={{
        title: 'My Tasks',
        tabBarLabel: 'Tasks',
        // tabBarIcon: ... (omitted as vector-icons might not be setup, using default or text if needed)
        // If I had vector icons:
        // tabBarIcon: ({ color, size }) => <Ionicons name="list" size={size} color={color} />
      }}
    />
    <Tab.Screen 
      name="Profile" 
      component={ProfileScreen} 
      options={{
        title: 'My Profile',
        tabBarLabel: 'Profile',
      }}
    />
  </Tab.Navigator>
);

const Navigation = () => {
  const { userToken, isLoading } = useAuth();

  if (isLoading) {
    return (
      <View className="flex-1 justify-center items-center bg-white">
        <ActivityIndicator size="large" color="#2563EB" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      {userToken ? <DashboardTabs /> : <AuthStack />}
    </NavigationContainer>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <Navigation />
      <Toast />
    </AuthProvider>
  );
}
