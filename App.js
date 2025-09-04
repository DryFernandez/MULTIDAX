import "./global.css";
import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { StatusBar } from 'expo-status-bar';
import { View, ActivityIndicator } from 'react-native';

// Import screens
import LoginScreen from './screens/LoginScreen';
import RegisterScreen from './screens/RegisterScreen';
import DashboardScreen from './screens/DashboardScreen';
import PortfolioScreen from './screens/PortfolioScreen';
import SettingsScreen from './screens/SettingsScreen';
import WeatherScreen from './screens/WeatherScreen';
import AudioRecorderScreen from './screens/AudioRecorderScreen';
import TranslateScreen from './screens/TranslateScreen';
import QRScannerScreen from './screens/QRScannerScreen';
import CalculatorScreen from './screens/CalculatorScreen';
import NotepadScreen from './screens/NotepadScreen';
import TaskScreen from './screens/TaskScreen';
import CalendarScreen from './screens/CalendarScreen';
import ClockScreen from './screens/ClockScreen';
import MeasurementScreen from './screens/MeasurementScreen';
import DrawingScreen from './screens/DrawingScreen';
import DigitalRulerScreen from './screens/DigitalRulerScreenSimple';
// import PainterScreen from './screens/PainterScreen';

// Import components
import CustomDrawerContent from './components/CustomDrawerContent';

// Import services
import AuthService from './services/AuthService';

const Stack = createStackNavigator();
const Drawer = createDrawerNavigator();

// Auth Stack (Login/Register)
const AuthStack = ({ onLogin }) => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="Login">
        {(props) => <LoginScreen {...props} onLogin={onLogin} />}
      </Stack.Screen>
      <Stack.Screen name="Register">
        {(props) => <RegisterScreen {...props} onLogin={onLogin} />}
      </Stack.Screen>
    </Stack.Navigator>
  );
};

// Main App Drawer Navigation
const MainDrawer = ({ onLogout }) => {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawerContent {...props} onLogout={onLogout} />}
      screenOptions={{
        headerShown: false,
        drawerType: 'front',
        drawerStyle: {
          width: 280,
        },
      }}
    >
      <Drawer.Screen name="Dashboard" component={DashboardScreen} />
      <Drawer.Screen name="Portfolio" component={PortfolioScreen} />
      <Drawer.Screen name="Weather" component={WeatherScreen} />
      <Drawer.Screen name="AudioRecorder" component={AudioRecorderScreen} />
      <Drawer.Screen name="Translate" component={TranslateScreen} />
      <Drawer.Screen name="QRScanner" component={QRScannerScreen} />
      <Drawer.Screen name="Calculator" component={CalculatorScreen} />
      <Drawer.Screen name="Notepad" component={NotepadScreen} />
      <Drawer.Screen name="Tasks" component={TaskScreen} />
      <Drawer.Screen name="Calendar" component={CalendarScreen} />
      <Drawer.Screen name="Clock" component={ClockScreen} />
      <Drawer.Screen name="Measurement" component={MeasurementScreen} />
      <Drawer.Screen name="Drawing" component={DrawingScreen} />
      <Drawer.Screen name="DigitalRuler" component={DigitalRulerScreen} />
      {/* <Drawer.Screen name="Painter" component={PainterScreen} /> */}
      <Drawer.Screen name="Settings" component={SettingsScreen} />
    </Drawer.Navigator>
  );
};

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const loggedIn = await AuthService.isLoggedIn();
      setIsLoggedIn(loggedIn);
    } catch (error) {
      console.error('Error checking auth status:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    const result = await AuthService.logout();
    if (result.success) {
      setIsLoggedIn(false);
    }
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <ActivityIndicator size="large" color="#2563eb" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <StatusBar style="auto" />
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
      >
        {isLoggedIn ? (
          <Stack.Screen name="Main">
            {() => <MainDrawer onLogout={handleLogout} />}
          </Stack.Screen>
        ) : (
          <Stack.Screen name="Auth">
            {() => <AuthStack onLogin={handleLogin} />}
          </Stack.Screen>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
