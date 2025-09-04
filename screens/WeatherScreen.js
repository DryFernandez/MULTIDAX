import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const WeatherScreen = ({ navigation }) => {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [location, setLocation] = useState('New York');

  // Mock weather data - In a real app, you'd fetch from OpenWeatherMap or similar API
  const mockWeatherData = {
    current: {
      temperature: 22,
      condition: 'Partly Cloudy',
      humidity: 65,
      windSpeed: 12,
      uvIndex: 6,
      feelsLike: 25,
      visibility: 10,
      pressure: 1013,
      icon: '⛅',
    },
    hourly: [
      { time: '12:00', temp: 22, icon: '⛅' },
      { time: '13:00', temp: 24, icon: '☀️' },
      { time: '14:00', temp: 26, icon: '☀️' },
      { time: '15:00', temp: 25, icon: '⛅' },
      { time: '16:00', temp: 23, icon: '🌤️' },
      { time: '17:00', temp: 21, icon: '🌤️' },
    ],
    daily: [
      { day: 'Today', high: 26, low: 18, condition: 'Partly Cloudy', icon: '⛅' },
      { day: 'Tomorrow', high: 28, low: 20, condition: 'Sunny', icon: '☀️' },
      { day: 'Wednesday', high: 24, low: 16, condition: 'Cloudy', icon: '☁️' },
      { day: 'Thursday', high: 22, low: 14, condition: 'Rainy', icon: '🌧️' },
      { day: 'Friday', high: 25, low: 17, condition: 'Partly Cloudy', icon: '⛅' },
      { day: 'Saturday', high: 27, low: 19, condition: 'Sunny', icon: '☀️' },
      { day: 'Sunday', high: 23, low: 15, condition: 'Cloudy', icon: '☁️' },
    ],
  };

  useEffect(() => {
    loadWeatherData();
  }, []);

  const loadWeatherData = async () => {
    setLoading(true);
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      setWeatherData(mockWeatherData);
    } catch (error) {
      Alert.alert('Error', 'Failed to load weather data');
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadWeatherData();
    setRefreshing(false);
  };

  const openDrawer = () => {
    navigation.openDrawer();
  };

  const changeLocation = () => {
    Alert.alert(
      'Change Location',
      'Location change feature will be implemented with GPS and city search.',
      [{ text: 'OK' }]
    );
  };

  if (loading && !weatherData) {
    return (
      <SafeAreaView className="flex-1 bg-blue-50">
        <View className="bg-white px-6 py-4 flex-row items-center justify-between shadow-sm">
          <TouchableOpacity onPress={openDrawer} className="p-2 -ml-2">
            <Text className="text-2xl">☰</Text>
          </TouchableOpacity>
          <Text className="text-lg font-semibold text-gray-900">Weather</Text>
          <View className="w-8" />
        </View>
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color="#2563eb" />
          <Text className="text-gray-600 text-base mt-4">Loading weather data...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-blue-50">
      {/* Header */}
      <View className="bg-white px-6 py-4 flex-row items-center justify-between shadow-sm">
        <TouchableOpacity onPress={openDrawer} className="p-2 -ml-2">
          <Text className="text-2xl">☰</Text>
        </TouchableOpacity>
        <Text className="text-lg font-semibold text-gray-900">Weather</Text>
        <TouchableOpacity onPress={changeLocation} className="p-2 -mr-2">
          <Text className="text-blue-600 font-medium">📍</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        className="flex-1"
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Current Weather */}
        <View className="mx-6 mt-6 mb-4">
          <TouchableOpacity onPress={changeLocation} className="flex-row items-center mb-4">
            <Text className="text-gray-700 text-lg font-medium mr-2">{location}</Text>
            <Text className="text-gray-500">📍</Text>
          </TouchableOpacity>
          
          <View className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl p-6 shadow-lg">
            <View className="items-center mb-6">
              <Text className="text-white text-6xl mb-2">
                {weatherData?.current?.icon}
              </Text>
              <Text className="text-white text-5xl font-light mb-2">
                {weatherData?.current?.temperature}°C
              </Text>
              <Text className="text-white text-lg">
                {weatherData?.current?.condition}
              </Text>
              <Text className="text-blue-100 text-sm">
                Feels like {weatherData?.current?.feelsLike}°C
              </Text>
            </View>
          </View>
        </View>

        {/* Weather Details */}
        <View className="mx-6 mb-6">
          <Text className="text-gray-800 text-lg font-semibold mb-3">Details</Text>
          <View className="bg-white rounded-xl p-4 shadow-sm">
            <View className="flex-row justify-between mb-4">
              <View className="flex-1 items-center">
                <Text className="text-gray-500 text-sm">Humidity</Text>
                <Text className="text-gray-900 text-lg font-semibold">
                  {weatherData?.current?.humidity}%
                </Text>
              </View>
              <View className="flex-1 items-center">
                <Text className="text-gray-500 text-sm">Wind</Text>
                <Text className="text-gray-900 text-lg font-semibold">
                  {weatherData?.current?.windSpeed} km/h
                </Text>
              </View>
              <View className="flex-1 items-center">
                <Text className="text-gray-500 text-sm">UV Index</Text>
                <Text className="text-gray-900 text-lg font-semibold">
                  {weatherData?.current?.uvIndex}
                </Text>
              </View>
            </View>
            <View className="flex-row justify-between">
              <View className="flex-1 items-center">
                <Text className="text-gray-500 text-sm">Visibility</Text>
                <Text className="text-gray-900 text-lg font-semibold">
                  {weatherData?.current?.visibility} km
                </Text>
              </View>
              <View className="flex-1 items-center">
                <Text className="text-gray-500 text-sm">Pressure</Text>
                <Text className="text-gray-900 text-lg font-semibold">
                  {weatherData?.current?.pressure} hPa
                </Text>
              </View>
              <View className="flex-1 items-center">
                <Text className="text-gray-500 text-sm">💧</Text>
                <Text className="text-gray-900 text-lg font-semibold">
                  {weatherData?.current?.humidity}%
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Hourly Forecast */}
        <View className="mx-6 mb-6">
          <Text className="text-gray-800 text-lg font-semibold mb-3">Hourly Forecast</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View className="flex-row space-x-3">
              {weatherData?.hourly?.map((hour, index) => (
                <View
                  key={index}
                  className="bg-white rounded-xl p-4 items-center shadow-sm"
                  style={{ width: 80 }}
                >
                  <Text className="text-gray-600 text-sm mb-2">{hour.time}</Text>
                  <Text className="text-2xl mb-2">{hour.icon}</Text>
                  <Text className="text-gray-900 font-semibold">{hour.temp}°</Text>
                </View>
              ))}
            </View>
          </ScrollView>
        </View>

        {/* 7-Day Forecast */}
        <View className="mx-6 mb-8">
          <Text className="text-gray-800 text-lg font-semibold mb-3">7-Day Forecast</Text>
          <View className="bg-white rounded-xl shadow-sm overflow-hidden">
            {weatherData?.daily?.map((day, index) => (
              <View
                key={index}
                className={`px-4 py-3 flex-row items-center justify-between ${
                  index !== weatherData.daily.length - 1 ? 'border-b border-gray-100' : ''
                }`}
              >
                <View className="flex-1">
                  <Text className="text-gray-900 font-medium">{day.day}</Text>
                  <Text className="text-gray-500 text-sm">{day.condition}</Text>
                </View>
                <Text className="text-2xl mx-4">{day.icon}</Text>
                <View className="flex-row items-center">
                  <Text className="text-gray-900 font-semibold mr-2">{day.high}°</Text>
                  <Text className="text-gray-500">{day.low}°</Text>
                </View>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default WeatherScreen;
