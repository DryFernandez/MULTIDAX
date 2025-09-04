import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const PortfolioScreen = ({ navigation }) => {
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
          Portfolio
        </Text>
        <View className="w-8" />
      </View>

      <ScrollView className="flex-1">
        <View className="px-6 py-8">
          {/* Header */}
          <View className="mb-8">
            <Text className="text-2xl font-bold text-gray-900 mb-2">
              Your Portfolio
            </Text>
            <Text className="text-gray-600 text-base">
              Track your investment performance
            </Text>
          </View>

          {/* Portfolio Summary */}
          <View className="bg-white rounded-lg p-6 mb-6 shadow-sm">
            <Text className="text-lg font-semibold text-gray-900 mb-4">
              Portfolio Summary
            </Text>
            <View className="flex-row justify-between items-center mb-3">
              <Text className="text-gray-600">Total Value</Text>
              <Text className="text-xl font-bold text-green-600">$0.00</Text>
            </View>
            <View className="flex-row justify-between items-center mb-3">
              <Text className="text-gray-600">Today's Change</Text>
              <Text className="text-base font-medium text-gray-500">$0.00 (0.00%)</Text>
            </View>
            <View className="flex-row justify-between items-center">
              <Text className="text-gray-600">Available Balance</Text>
              <Text className="text-base font-medium text-gray-900">$0.00</Text>
            </View>
          </View>

          {/* Holdings */}
          <View className="bg-white rounded-lg p-6 shadow-sm">
            <Text className="text-lg font-semibold text-gray-900 mb-4">
              Your Holdings
            </Text>
            <View className="items-center py-8">
              <Text className="text-gray-500 text-base mb-2">
                No investments yet
              </Text>
              <Text className="text-gray-400 text-sm text-center">
                Start trading to see your portfolio here
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default PortfolioScreen;
