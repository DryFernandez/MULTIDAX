import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const SettingsScreen = ({ navigation }) => {
  const openDrawer = () => {
    navigation.openDrawer();
  };

  const settingsItems = [
    {
      id: 1,
      title: 'Account Settings',
      subtitle: 'Manage your account information',
      icon: '👤',
    },
    {
      id: 2,
      title: 'Security',
      subtitle: 'Password, 2FA, and security settings',
      icon: '🔒',
    },
    {
      id: 3,
      title: 'Notifications',
      subtitle: 'Push notifications and alerts',
      icon: '🔔',
    },
    {
      id: 4,
      title: 'Trading Preferences',
      subtitle: 'Customize your trading experience',
      icon: '⚡',
    },
    {
      id: 5,
      title: 'Privacy',
      subtitle: 'Data usage and privacy controls',
      icon: '🛡️',
    },
    {
      id: 6,
      title: 'About',
      subtitle: 'App version and legal information',
      icon: 'ℹ️',
    },
  ];

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      {/* Header with Menu Button */}
      <View className="bg-white px-6 py-4 flex-row items-center justify-between shadow-sm">
        <TouchableOpacity
          onPress={openDrawer}
          className="p-2 -ml-2"
        >
          <Text className="text-2xl">☰</Text>
        </TouchableOpacity>
        <Text className="text-lg font-semibold text-gray-900">
          Settings
        </Text>
        <View className="w-8" />
      </View>

      <ScrollView className="flex-1">
        <View className="px-6 py-8">
          {/* Header */}
          <View className="mb-8">
            <Text className="text-2xl font-bold text-gray-900 mb-2">
              Settings
            </Text>
            <Text className="text-gray-600 text-base">
              Manage your app preferences
            </Text>
          </View>

          {/* Settings Items */}
          <View className="bg-white rounded-lg shadow-sm overflow-hidden">
            {settingsItems.map((item, index) => (
              <View
                key={item.id}
                className={`px-6 py-4 flex-row items-center ${
                  index !== settingsItems.length - 1 ? 'border-b border-gray-100' : ''
                }`}
              >
                <Text className="text-2xl mr-4">{item.icon}</Text>
                <View className="flex-1">
                  <Text className="text-gray-900 text-base font-medium mb-1">
                    {item.title}
                  </Text>
                  <Text className="text-gray-500 text-sm">
                    {item.subtitle}
                  </Text>
                </View>
                <Text className="text-gray-400 text-lg">›</Text>
              </View>
            ))}
          </View>

          {/* App Version */}
          <View className="mt-8 items-center">
            <Text className="text-gray-500 text-sm">
              MULTIDAX Version 1.0.0
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SettingsScreen;
