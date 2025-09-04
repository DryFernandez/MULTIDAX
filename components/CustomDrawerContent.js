import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  Alert,
  ScrollView,
  Image
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AuthService from '../services/AuthService';

const CustomDrawerContent = ({ navigation, onLogout }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    const currentUser = await AuthService.getCurrentUser();
    setUser(currentUser);
  };

  const handleLogout = async () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            if (onLogout) {
              await onLogout();
            }
          },
        },
      ]
    );
  };

  const menuItems = [
    {
      id: 1,
      title: 'Dashboard',
      icon: '🏠',
      route: 'Dashboard',
    },
    {
      id: 2,
      title: 'Portfolio',
      icon: '📊',
      route: 'Portfolio',
    },
    {
      id: 3,
      title: 'Weather',
      icon: '🌤️',
      route: 'Weather',
    },
    {
      id: 4,
      title: 'Audio Recorder',
      icon: '🎙️',
      route: 'AudioRecorder',
    },
    {
      id: 5,
      title: 'Translator',
      icon: '�',
      route: 'Translate',
    },
    {
      id: 6,
      title: 'QR Scanner',
      icon: '📷',
      route: 'QRScanner',
    },
    {
      id: 7,
      title: 'Calculator',
      icon: '🧮',
      route: 'Calculator',
    },
    {
      id: 8,
      title: 'Notepad',
      icon: '📝',
      route: 'Notepad',
    },
    {
      id: 9,
      title: 'Tasks',
      icon: '✅',
      route: 'Tasks',
    },
    {
      id: 10,
      title: 'Calendar',
      icon: '📅',
      route: 'Calendar',
    },
    {
      id: 11,
      title: 'Measurement',
      icon: '📏',
      route: 'Measurement',
    },
    {
      id: 12,
      title: 'Drawing',
      icon: '🎨',
      route: 'Drawing',
    },
    {
      id: 13,
      title: 'Digital Ruler',
      icon: '📐',
      route: 'DigitalRuler',
    },
    {
      id: 14,
      title: 'Clock',
      icon: '🕐',
      route: 'Clock',
    },
    {
      id: 15,
      title: 'Settings',
      icon: '⚙️',
      route: 'Settings',
    },
  ];

  const navigateToScreen = (route) => {
    const availableScreens = ['Dashboard', 'Portfolio', 'Settings', 'Weather', 'AudioRecorder', 'Translate', 'QRScanner', 'Calculator', 'Notepad', 'Tasks', 'Calendar', 'Clock', 'Measurement', 'Drawing', 'DigitalRuler'];
    
    if (availableScreens.includes(route)) {
      navigation.navigate(route);
    } else {
      // For now, show alert for unimplemented screens
      Alert.alert('Coming Soon', `${route} screen will be available soon!`);
    }
    navigation.closeDrawer();
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView className="flex-1">
        {/* User Profile Section */}
        <View className="bg-blue-600 px-6 py-8">
          <View className="items-center">
            <View className="w-16 h-16 bg-white rounded-full items-center justify-center mb-3">
              <Text className="text-blue-600 text-xl font-bold">
                {user?.name?.charAt(0).toUpperCase() || 'U'}
              </Text>
            </View>
            <Text className="text-white text-lg font-semibold">
              {user?.name || 'User'}
            </Text>
            <Text className="text-blue-100 text-sm">
              {user?.email || 'user@example.com'}
            </Text>
          </View>
        </View>

        {/* Menu Items */}
        <View className="flex-1 py-4">
          {menuItems.map((item) => (
            <TouchableOpacity
              key={item.id}
              onPress={() => navigateToScreen(item.route)}
              className="flex-row items-center px-6 py-4 border-b border-gray-100"
            >
              <Text className="text-2xl mr-4">{item.icon}</Text>
              <Text className="text-gray-800 text-base font-medium flex-1">
                {item.title}
              </Text>
              <Text className="text-gray-400">›</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* App Info Section */}
        <View className="px-6 py-4 border-t border-gray-200">
          <Text className="text-gray-500 text-xs text-center mb-2">
            MULTIDAX v1.0.0
          </Text>
          <TouchableOpacity
            onPress={handleLogout}
            className="bg-red-50 py-3 px-4 rounded-lg flex-row items-center justify-center"
          >
            <Text className="text-red-600 text-base font-medium mr-2">
              🚪 Logout
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default CustomDrawerContent;
