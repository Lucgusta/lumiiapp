import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'react-native';
import { AuthProvider } from './contexts/AuthContext';
import { GoalProvider } from './contexts/GoalContext';
import { ThemeProvider } from './contexts/ThemeContext';

// Screens
import Login from './pages/Login';
import Home from './pages/Home';
import Diario from './pages/Diario';
import Exercicios from './pages/Exercicios';
import Dicas from './pages/Dicas';
import Apoio from './pages/Apoio';

// Components
import Dashboard from './components/Dashboard';
import BottomNav from './components/BottomNav.js';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const MainTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#ffffff',
          borderTopWidth: 1,
          borderTopColor: '#e5e7eb',
          paddingBottom: 5,
          paddingTop: 5,
          height: 60,
        },
        tabBarActiveTintColor: '#3b82f6',
        tabBarInactiveTintColor: '#6b7280',
      }}
    >
      <Tab.Screen 
        name="Home" 
        component={Home}
        options={{
          tabBarIcon: ({ color, size }) => (
            <BottomNav icon="🏠" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen 
        name="Diario" 
        component={Diario}
        options={{
          tabBarIcon: ({ color, size }) => (
            <BottomNav icon="📝" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen 
        name="Exercicios" 
        component={Exercicios}
        options={{
          tabBarIcon: ({ color, size }) => (
            <BottomNav icon="💪" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen 
        name="Dicas" 
        component={Dicas}
        options={{
          tabBarIcon: ({ color, size }) => (
            <BottomNav icon="💡" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen 
        name="Apoio" 
        component={Apoio}
        options={{
          tabBarIcon: ({ color, size }) => (
            <BottomNav icon="🤝" color={color} size={size} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <GoalProvider>
        <ThemeProvider>
          <NavigationContainer>
            <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
            <Stack.Navigator
              screenOptions={{
                headerShown: false,
              }}
            >
              <Stack.Screen name="Login" component={Login} />
              <Stack.Screen name="Main" component={MainTabs} />
              <Stack.Screen name="Dashboard" component={Dashboard} />
            </Stack.Navigator>
          </NavigationContainer>
        </ThemeProvider>
      </GoalProvider>
    </AuthProvider>
  );
};

export default App; 
