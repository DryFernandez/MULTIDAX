import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Alert, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ClockScreen = ({ navigation }) => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [activeTab, setActiveTab] = useState('clock'); // clock, stopwatch, timer, alarm
  const [stopwatchTime, setStopwatchTime] = useState(0);
  const [stopwatchRunning, setStopwatchRunning] = useState(false);
  const [timerTime, setTimerTime] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);
  const [timerInput, setTimerInput] = useState({ minutes: '', seconds: '' });
  const [alarms, setAlarms] = useState([]);
  const [newAlarmTime, setNewAlarmTime] = useState('');

  const openDrawer = () => {
    navigation.openDrawer();
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let interval;
    if (stopwatchRunning) {
      interval = setInterval(() => {
        setStopwatchTime(prev => prev + 10);
      }, 10);
    }
    return () => clearInterval(interval);
  }, [stopwatchRunning]);

  useEffect(() => {
    let interval;
    if (timerRunning && timerTime > 0) {
      interval = setInterval(() => {
        setTimerTime(prev => {
          if (prev <= 1000) {
            setTimerRunning(false);
            Alert.alert('Timer', 'Time\'s up!');
            return 0;
          }
          return prev - 1000;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timerRunning, timerTime]);

  useEffect(() => {
    loadAlarms();
  }, []);

  const loadAlarms = async () => {
    try {
      const savedAlarms = await AsyncStorage.getItem('alarms');
      if (savedAlarms) {
        setAlarms(JSON.parse(savedAlarms));
      }
    } catch (error) {
      console.error('Error loading alarms:', error);
    }
  };

  const saveAlarms = async (alarmsToSave) => {
    try {
      await AsyncStorage.setItem('alarms', JSON.stringify(alarmsToSave));
    } catch (error) {
      console.error('Error saving alarms:', error);
    }
  };

  const formatTime = (time) => {
    const hours = String(time.getHours()).padStart(2, '0');
    const minutes = String(time.getMinutes()).padStart(2, '0');
    const seconds = String(time.getSeconds()).padStart(2, '0');
    return `${hours}:${minutes}:${seconds}`;
  };

  const formatStopwatchTime = (time) => {
    const minutes = Math.floor(time / 60000);
    const seconds = Math.floor((time % 60000) / 1000);
    const centiseconds = Math.floor((time % 1000) / 10);
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${String(centiseconds).padStart(2, '0')}`;
  };

  const formatTimerTime = (time) => {
    const minutes = Math.floor(time / 60000);
    const seconds = Math.floor((time % 60000) / 1000);
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  };

  const startStopwatch = () => {
    setStopwatchRunning(true);
  };

  const stopStopwatch = () => {
    setStopwatchRunning(false);
  };

  const resetStopwatch = () => {
    setStopwatchTime(0);
    setStopwatchRunning(false);
  };

  const startTimer = () => {
    const minutes = parseInt(timerInput.minutes) || 0;
    const seconds = parseInt(timerInput.seconds) || 0;
    const totalTime = (minutes * 60 + seconds) * 1000;
    
    if (totalTime <= 0) {
      Alert.alert('Error', 'Please enter a valid time');
      return;
    }
    
    setTimerTime(totalTime);
    setTimerRunning(true);
  };

  const stopTimer = () => {
    setTimerRunning(false);
  };

  const resetTimer = () => {
    setTimerTime(0);
    setTimerRunning(false);
    setTimerInput({ minutes: '', seconds: '' });
  };

  const addAlarm = () => {
    if (!newAlarmTime.match(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/)) {
      Alert.alert('Error', 'Please enter time in HH:MM format');
      return;
    }

    const newAlarm = {
      id: Date.now().toString(),
      time: newAlarmTime,
      enabled: true,
      label: 'Alarm',
    };

    const updatedAlarms = [...alarms, newAlarm];
    setAlarms(updatedAlarms);
    saveAlarms(updatedAlarms);
    setNewAlarmTime('');
  };

  const toggleAlarm = (alarmId) => {
    const updatedAlarms = alarms.map(alarm =>
      alarm.id === alarmId ? { ...alarm, enabled: !alarm.enabled } : alarm
    );
    setAlarms(updatedAlarms);
    saveAlarms(updatedAlarms);
  };

  const deleteAlarm = (alarmId) => {
    const updatedAlarms = alarms.filter(alarm => alarm.id !== alarmId);
    setAlarms(updatedAlarms);
    saveAlarms(updatedAlarms);
  };

  const renderClockTab = () => (
    <View className="flex-1 items-center justify-center">
      <Text className="text-6xl font-thin text-gray-900 mb-4">
        {formatTime(currentTime)}
      </Text>
      <Text className="text-xl text-gray-600">
        {currentTime.toLocaleDateString('en-US', { 
          weekday: 'long', 
          year: 'numeric', 
          month: 'long', 
          day: 'numeric' 
        })}
      </Text>
    </View>
  );

  const renderStopwatchTab = () => (
    <View className="flex-1 items-center justify-center">
      <Text className="text-6xl font-thin text-gray-900 mb-8">
        {formatStopwatchTime(stopwatchTime)}
      </Text>
      <View className="flex-row">
        <TouchableOpacity
          onPress={resetStopwatch}
          className="bg-gray-600 rounded-full w-20 h-20 items-center justify-center mr-8"
        >
          <Text className="text-white font-semibold">Reset</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={stopwatchRunning ? stopStopwatch : startStopwatch}
          className={`rounded-full w-20 h-20 items-center justify-center ${
            stopwatchRunning ? 'bg-red-600' : 'bg-green-600'
          }`}
        >
          <Text className="text-white font-semibold">
            {stopwatchRunning ? 'Stop' : 'Start'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderTimerTab = () => (
    <View className="flex-1 items-center justify-center">
      <Text className="text-6xl font-thin text-gray-900 mb-8">
        {formatTimerTime(timerTime)}
      </Text>
      
      {!timerRunning && timerTime === 0 && (
        <View className="flex-row mb-8">
          <TextInput
            value={timerInput.minutes}
            onChangeText={(text) => setTimerInput(prev => ({ ...prev, minutes: text }))}
            placeholder="MM"
            keyboardType="numeric"
            maxLength={2}
            className="border border-gray-300 rounded-lg px-3 py-2 w-16 text-center mr-2"
          />
          <Text className="text-2xl self-center">:</Text>
          <TextInput
            value={timerInput.seconds}
            onChangeText={(text) => setTimerInput(prev => ({ ...prev, seconds: text }))}
            placeholder="SS"
            keyboardType="numeric"
            maxLength={2}
            className="border border-gray-300 rounded-lg px-3 py-2 w-16 text-center ml-2"
          />
        </View>
      )}
      
      <View className="flex-row">
        <TouchableOpacity
          onPress={resetTimer}
          className="bg-gray-600 rounded-full w-20 h-20 items-center justify-center mr-8"
        >
          <Text className="text-white font-semibold">Reset</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={timerRunning ? stopTimer : startTimer}
          className={`rounded-full w-20 h-20 items-center justify-center ${
            timerRunning ? 'bg-red-600' : 'bg-green-600'
          }`}
        >
          <Text className="text-white font-semibold">
            {timerRunning ? 'Stop' : 'Start'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderAlarmTab = () => (
    <View className="flex-1">
      <View className="p-4">
        <View className="flex-row mb-4">
          <TextInput
            value={newAlarmTime}
            onChangeText={setNewAlarmTime}
            placeholder="HH:MM"
            className="flex-1 border border-gray-300 rounded-lg px-3 py-2 mr-2"
          />
          <TouchableOpacity
            onPress={addAlarm}
            className="bg-blue-600 rounded-lg px-4 py-2"
          >
            <Text className="text-white font-semibold">Add</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView className="flex-1">
        {alarms.map((alarm) => (
          <View key={alarm.id} className="bg-white mx-4 mb-2 rounded-lg p-4 shadow-sm">
            <View className="flex-row items-center justify-between">
              <View className="flex-1">
                <Text className={`text-2xl font-light ${alarm.enabled ? 'text-gray-900' : 'text-gray-400'}`}>
                  {alarm.time}
                </Text>
                <Text className={`text-sm ${alarm.enabled ? 'text-gray-600' : 'text-gray-400'}`}>
                  {alarm.label}
                </Text>
              </View>
              <View className="flex-row items-center">
                <TouchableOpacity
                  onPress={() => toggleAlarm(alarm.id)}
                  className={`w-12 h-6 rounded-full mr-4 ${alarm.enabled ? 'bg-green-600' : 'bg-gray-300'}`}
                >
                  <View className={`w-6 h-6 bg-white rounded-full shadow-sm transform ${
                    alarm.enabled ? 'translate-x-6' : 'translate-x-0'
                  }`} />
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => deleteAlarm(alarm.id)}
                  className="p-2"
                >
                  <Text className="text-red-600">🗑️</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ))}
        {alarms.length === 0 && (
          <View className="items-center py-8">
            <Text className="text-gray-500">No alarms set</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );

  const tabs = [
    { id: 'clock', label: 'Clock', icon: '🕐' },
    { id: 'stopwatch', label: 'Stopwatch', icon: '⏱️' },
    { id: 'timer', label: 'Timer', icon: '⏲️' },
    { id: 'alarm', label: 'Alarm', icon: '⏰' },
  ];

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      {/* Header */}
      <View className="bg-white px-6 py-4 flex-row items-center justify-between shadow-sm">
        <TouchableOpacity onPress={openDrawer} className="p-2 -ml-2">
          <Text className="text-2xl">☰</Text>
        </TouchableOpacity>
        <Text className="text-lg font-semibold text-gray-900">Clock</Text>
        <View className="w-8" />
      </View>

      {/* Tab Navigation */}
      <View className="bg-white flex-row">
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab.id}
            onPress={() => setActiveTab(tab.id)}
            className={`flex-1 py-4 items-center ${
              activeTab === tab.id ? 'border-b-2 border-blue-600' : ''
            }`}
          >
            <Text className="text-lg mb-1">{tab.icon}</Text>
            <Text className={`text-sm ${
              activeTab === tab.id ? 'text-blue-600 font-semibold' : 'text-gray-600'
            }`}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Tab Content */}
      <View className="flex-1 bg-white">
        {activeTab === 'clock' && renderClockTab()}
        {activeTab === 'stopwatch' && renderStopwatchTab()}
        {activeTab === 'timer' && renderTimerTab()}
        {activeTab === 'alarm' && renderAlarmTab()}
      </View>
    </SafeAreaView>
  );
};

export default ClockScreen;
