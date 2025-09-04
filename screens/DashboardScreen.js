import React, { useState, useEffect } from 'react';
import { View, Text, Alert, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomButton from '../components/CustomButton';
import AuthService from '../services/AuthService';

const DashboardScreen = ({ navigation }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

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
            setLoading(true);
            const result = await AuthService.logout();
            if (result.success) {
              // Use replace instead of reset for simpler navigation
              navigation.replace('Login');
            }
            setLoading(false);
          },
        },
      ]
    );
  };

  const openDrawer = () => {
    navigation.openDrawer();
  };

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
          Dashboard
        </Text>
        <View className="w-8" />
      </View>

      <ScrollView className="flex-1">
        <View className="px-6 py-8">
          {/* Welcome Section */}
          <View className="items-center mb-8">
            <View className="w-20 h-20 bg-blue-100 rounded-full items-center justify-center mb-4">
              <Text className="text-blue-600 text-2xl font-bold">
                {user?.name?.charAt(0).toUpperCase() || 'U'}
              </Text>
            </View>
            <Text className="text-2xl font-bold text-gray-900 mb-2">
              Welcome, {user?.name || 'User'}!
            </Text>
            <Text className="text-gray-600 text-base text-center">
              {user?.email}
            </Text>
          </View>

          {/* Dashboard Cards */}
          <View className="mb-8">
            <Text className="text-lg font-semibold text-gray-900 mb-4">
              Quick Actions
            </Text>
            
            <View className="bg-white rounded-lg p-6 mb-4 shadow-sm">
              <Text className="text-base font-medium text-gray-900 mb-2">
                Account Overview
              </Text>
              <Text className="text-gray-600 text-sm">
                View your account details and preferences
              </Text>
            </View>

            <View className="bg-white rounded-lg p-6 mb-4 shadow-sm">
              <Text className="text-base font-medium text-gray-900 mb-2">
                Trading Dashboard
              </Text>
              <Text className="text-gray-600 text-sm">
                Access your trading portfolio and market data
              </Text>
            </View>

            <View className="bg-white rounded-lg p-6 mb-4 shadow-sm">
              <Text className="text-base font-medium text-gray-900 mb-2">
                Settings
              </Text>
              <Text className="text-gray-600 text-sm">
                Manage your account settings and security
              </Text>
            </View>
          </View>

          {/* Stats */}
          <View className="mb-8">
            <Text className="text-lg font-semibold text-gray-900 mb-4">
              Statistics
            </Text>
            
            <View className="flex-row justify-between">
              <View className="bg-green-50 rounded-lg p-4 flex-1 mr-2">
                <Text className="text-green-600 text-2xl font-bold">$0.00</Text>
                <Text className="text-green-700 text-sm">Portfolio Value</Text>
              </View>
              
              <View className="bg-blue-50 rounded-lg p-4 flex-1 ml-2">
                <Text className="text-blue-600 text-2xl font-bold">0</Text>
                <Text className="text-blue-700 text-sm">Active Trades</Text>
              </View>
            </View>
          </View>

          {/* Quick Actions */}
          <View className="mb-8">
            <Text className="text-lg font-semibold text-gray-900 mb-4">
              Quick Actions
            </Text>
            
            <View className="flex-row justify-between">
              <TouchableOpacity 
                className="bg-blue-600 rounded-lg p-4 flex-1 mr-2 items-center"
                onPress={() => Alert.alert('Info', 'Trading feature coming soon!')}
              >
                <Text className="text-white text-base font-semibold">
                  Start Trading
                </Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                className="bg-gray-600 rounded-lg p-4 flex-1 ml-2 items-center"
                onPress={() => navigation.navigate('Portfolio')}
              >
                <Text className="text-white text-base font-semibold">
                  View Portfolio
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default DashboardScreen;
