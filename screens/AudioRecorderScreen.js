import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Audio } from 'expo-av';

const AudioRecorderScreen = ({ navigation }) => {
  const [recording, setRecording] = useState(null);
  const [isRecording, setIsRecording] = useState(false);
  const [recordings, setRecordings] = useState([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [sound, setSound] = useState(null);
  const [hasPermission, setHasPermission] = useState(null);
  const [recordingDuration, setRecordingDuration] = useState(0);

  useEffect(() => {
    getPermissions();
    return () => {
      if (sound) {
        sound.unloadAsync();
      }
    };
  }, []);

  useEffect(() => {
    let interval;
    if (isRecording) {
      interval = setInterval(() => {
        setRecordingDuration(prev => prev + 1);
      }, 1000);
    } else {
      setRecordingDuration(0);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  const getPermissions = async () => {
    try {
      const { status } = await Audio.requestPermissionsAsync();
      setHasPermission(status === 'granted');
      
      if (status === 'granted') {
        await Audio.setAudioModeAsync({
          allowsRecordingIOS: true,
          playsInSilentModeIOS: true,
        });
      }
    } catch (error) {
      console.error('Failed to get permissions:', error);
      setHasPermission(false);
    }
  };

  const openDrawer = () => {
    navigation.openDrawer();
  };

  const startRecording = async () => {
    try {
      if (!hasPermission) {
        Alert.alert('Permission Required', 'Please enable microphone access to record audio.');
        return;
      }

      const { recording } = await Audio.Recording.createAsync(
        Audio.RecordingOptionsPresets.HIGH_QUALITY
      );
      
      setRecording(recording);
      setIsRecording(true);
      setRecordingDuration(0);
    } catch (error) {
      console.error('Failed to start recording:', error);
      Alert.alert('Error', 'Failed to start recording');
    }
  };

  const stopRecording = async () => {
    try {
      setIsRecording(false);
      await recording.stopAndUnloadAsync();
      
      const uri = recording.getURI();
      const duration = recordingDuration;
      
      const newRecording = {
        id: Date.now(),
        uri,
        duration,
        date: new Date().toLocaleString(),
        name: `Recording ${recordings.length + 1}`,
      };
      
      setRecordings(prev => [newRecording, ...prev]);
      setRecording(null);
      setRecordingDuration(0);
      
      Alert.alert('Success', 'Recording saved successfully!');
    } catch (error) {
      console.error('Failed to stop recording:', error);
      Alert.alert('Error', 'Failed to stop recording');
    }
  };

  const playRecording = async (uri) => {
    try {
      if (sound) {
        await sound.unloadAsync();
      }

      const { sound: newSound } = await Audio.Sound.createAsync({ uri });
      setSound(newSound);
      setIsPlaying(true);
      
      await newSound.playAsync();
      
      newSound.setOnPlaybackStatusUpdate((status) => {
        if (status.didJustFinish) {
          setIsPlaying(false);
        }
      });
    } catch (error) {
      console.error('Failed to play recording:', error);
      Alert.alert('Error', 'Failed to play recording');
    }
  };

  const stopPlayback = async () => {
    if (sound) {
      await sound.stopAsync();
      setIsPlaying(false);
    }
  };

  const deleteRecording = (id) => {
    Alert.alert(
      'Delete Recording',
      'Are you sure you want to delete this recording?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            setRecordings(prev => prev.filter(rec => rec.id !== id));
          },
        },
      ]
    );
  };

  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (hasPermission === null) {
    return (
      <SafeAreaView className="flex-1 bg-gray-50">
        <View className="bg-white px-6 py-4 flex-row items-center justify-between shadow-sm">
          <TouchableOpacity onPress={openDrawer} className="p-2 -ml-2">
            <Text className="text-2xl">☰</Text>
          </TouchableOpacity>
          <Text className="text-lg font-semibold text-gray-900">Audio Recorder</Text>
          <View className="w-8" />
        </View>
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color="#2563eb" />
          <Text className="text-gray-600 text-base mt-4">Requesting permissions...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (hasPermission === false) {
    return (
      <SafeAreaView className="flex-1 bg-gray-50">
        <View className="bg-white px-6 py-4 flex-row items-center justify-between shadow-sm">
          <TouchableOpacity onPress={openDrawer} className="p-2 -ml-2">
            <Text className="text-2xl">☰</Text>
          </TouchableOpacity>
          <Text className="text-lg font-semibold text-gray-900">Audio Recorder</Text>
          <View className="w-8" />
        </View>
        <View className="flex-1 items-center justify-center px-6">
          <Text className="text-red-600 text-lg font-semibold mb-4">
            Microphone Permission Required
          </Text>
          <Text className="text-gray-600 text-base text-center mb-6">
            This app needs microphone access to record audio.
          </Text>
          <TouchableOpacity
            onPress={getPermissions}
            className="bg-blue-600 px-6 py-3 rounded-lg"
          >
            <Text className="text-white font-semibold">Grant Permission</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      {/* Header */}
      <View className="bg-white px-6 py-4 flex-row items-center justify-between shadow-sm">
        <TouchableOpacity onPress={openDrawer} className="p-2 -ml-2">
          <Text className="text-2xl">☰</Text>
        </TouchableOpacity>
        <Text className="text-lg font-semibold text-gray-900">Audio Recorder</Text>
        <View className="w-8" />
      </View>

      <ScrollView className="flex-1">
        {/* Recording Controls */}
        <View className="mx-6 mt-6 mb-6">
          <View className="bg-white rounded-xl p-8 shadow-sm items-center">
            <Text className="text-2xl font-bold text-gray-900 mb-8">
              Voice Recorder
            </Text>
            
            {/* Recording Button */}
            <TouchableOpacity
              onPress={isRecording ? stopRecording : startRecording}
              className={`w-32 h-32 rounded-full items-center justify-center mb-6 ${
                isRecording ? 'bg-red-500' : 'bg-blue-500'
              } shadow-lg`}
            >
              <Text className="text-white text-4xl">
                {isRecording ? '⏹️' : '🎙️'}
              </Text>
            </TouchableOpacity>

            {/* Recording Status */}
            <View className="items-center">
              <Text className="text-gray-600 text-lg mb-2">
                {isRecording ? 'Recording...' : 'Tap to record'}
              </Text>
              {isRecording && (
                <View className="bg-red-100 px-4 py-2 rounded-full">
                  <Text className="text-red-600 font-mono text-lg">
                    {formatDuration(recordingDuration)}
                  </Text>
                </View>
              )}
            </View>

            {/* Recording Info */}
            <View className="mt-6 bg-gray-50 p-4 rounded-lg w-full">
              <Text className="text-gray-700 text-center text-sm">
                {isRecording 
                  ? 'Press stop when you\'re done recording'
                  : 'High quality audio recording\nSupports all audio formats'
                }
              </Text>
            </View>
          </View>
        </View>

        {/* Recording Statistics */}
        <View className="mx-6 mb-6">
          <View className="bg-white rounded-xl p-6 shadow-sm">
            <Text className="text-lg font-semibold text-gray-900 mb-4">
              Statistics
            </Text>
            <View className="flex-row justify-between">
              <View className="items-center flex-1">
                <Text className="text-2xl font-bold text-blue-600">
                  {recordings.length}
                </Text>
                <Text className="text-gray-600 text-sm">Total Recordings</Text>
              </View>
              <View className="items-center flex-1">
                <Text className="text-2xl font-bold text-green-600">
                  {recordings.reduce((total, rec) => total + rec.duration, 0)}s
                </Text>
                <Text className="text-gray-600 text-sm">Total Duration</Text>
              </View>
              <View className="items-center flex-1">
                <Text className="text-2xl font-bold text-purple-600">
                  {recordings.length > 0 ? 
                    Math.round(recordings.reduce((total, rec) => total + rec.duration, 0) / recordings.length) : 0}s
                </Text>
                <Text className="text-gray-600 text-sm">Avg Duration</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Recordings List */}
        {recordings.length > 0 && (
          <View className="mx-6 mb-8">
            <Text className="text-lg font-semibold text-gray-900 mb-4">
              Your Recordings ({recordings.length})
            </Text>
            <View className="bg-white rounded-xl shadow-sm overflow-hidden">
              {recordings.map((rec, index) => (
                <View
                  key={rec.id}
                  className={`px-4 py-4 ${
                    index !== recordings.length - 1 ? 'border-b border-gray-100' : ''
                  }`}
                >
                  <View className="flex-row items-center justify-between">
                    <View className="flex-1">
                      <Text className="text-gray-900 font-semibold text-base">
                        {rec.name}
                      </Text>
                      <Text className="text-gray-500 text-sm mt-1">
                        {rec.date}
                      </Text>
                      <Text className="text-blue-600 text-sm">
                        Duration: {formatDuration(rec.duration)}
                      </Text>
                    </View>
                    <View className="flex-row items-center space-x-3">
                      <TouchableOpacity
                        onPress={() => isPlaying ? stopPlayback() : playRecording(rec.uri)}
                        className="bg-blue-100 p-3 rounded-full"
                      >
                        <Text className="text-lg">
                          {isPlaying ? '⏸️' : '▶️'}
                        </Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        onPress={() => deleteRecording(rec.id)}
                        className="bg-red-100 p-3 rounded-full"
                      >
                        <Text className="text-lg">🗑️</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              ))}
            </View>
          </View>
        )}

        {recordings.length === 0 && (
          <View className="mx-6 mb-8">
            <View className="bg-white rounded-xl p-8 shadow-sm items-center">
              <Text className="text-6xl mb-4">🎤</Text>
              <Text className="text-gray-500 text-lg font-medium mb-2">
                No recordings yet
              </Text>
              <Text className="text-gray-400 text-center">
                Start recording to see your audio files here
              </Text>
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default AudioRecorderScreen;
