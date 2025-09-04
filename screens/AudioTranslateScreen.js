import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Audio } from 'expo-av';
import * as Speech from 'expo-speech';

const { width } = Dimensions.get('window');

const AudioTranslateScreen = ({ navigation }) => {
  const [recording, setRecording] = useState(null);
  const [isRecording, setIsRecording] = useState(false);
  const [recordings, setRecordings] = useState([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [sound, setSound] = useState(null);
  const [transcription, setTranscription] = useState('');
  const [translation, setTranslation] = useState('');
  const [isTranslating, setIsTranslating] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('Spanish');
  const [hasPermission, setHasPermission] = useState(null);

  const languages = [
    { code: 'es', name: 'Spanish', flag: '🇪🇸' },
    { code: 'fr', name: 'French', flag: '🇫🇷' },
    { code: 'de', name: 'German', flag: '🇩🇪' },
    { code: 'it', name: 'Italian', flag: '🇮🇹' },
    { code: 'pt', name: 'Portuguese', flag: '🇵🇹' },
    { code: 'zh', name: 'Chinese', flag: '🇨🇳' },
    { code: 'ja', name: 'Japanese', flag: '🇯🇵' },
    { code: 'ko', name: 'Korean', flag: '🇰🇷' },
  ];

  useEffect(() => {
    getPermissions();
    return () => {
      if (sound) {
        sound.unloadAsync();
      }
    };
  }, []);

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
      setTranscription('');
      setTranslation('');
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
      const newRecording = {
        id: Date.now(),
        uri,
        duration: recording._finalDurationMillis || 0,
        date: new Date().toLocaleString(),
      };
      
      setRecordings(prev => [newRecording, ...prev]);
      setRecording(null);
      
      // Simulate transcription (in real app, use speech-to-text service)
      simulateTranscription();
    } catch (error) {
      console.error('Failed to stop recording:', error);
      Alert.alert('Error', 'Failed to stop recording');
    }
  };

  const simulateTranscription = () => {
    // Mock transcription - in real app, use services like Google Speech-to-Text
    const mockTranscriptions = [
      "Hello, how are you today?",
      "I would like to order some food please.",
      "Where is the nearest restaurant?",
      "Can you help me with directions?",
      "What time is it now?",
    ];
    
    const randomTranscription = mockTranscriptions[Math.floor(Math.random() * mockTranscriptions.length)];
    setTranscription(randomTranscription);
    
    // Auto-translate after transcription
    setTimeout(() => {
      translateText(randomTranscription);
    }, 1000);
  };

  const translateText = async (text) => {
    setIsTranslating(true);
    
    try {
      // Mock translation - in real app, use services like Google Translate API
      const mockTranslations = {
        'Spanish': {
          "Hello, how are you today?": "Hola, ¿cómo estás hoy?",
          "I would like to order some food please.": "Me gustaría pedir comida, por favor.",
          "Where is the nearest restaurant?": "¿Dónde está el restaurante más cercano?",
          "Can you help me with directions?": "¿Puedes ayudarme con las direcciones?",
          "What time is it now?": "¿Qué hora es ahora?",
        },
        'French': {
          "Hello, how are you today?": "Bonjour, comment allez-vous aujourd'hui?",
          "I would like to order some food please.": "J'aimerais commander de la nourriture s'il vous plaît.",
          "Where is the nearest restaurant?": "Où est le restaurant le plus proche?",
          "Can you help me with directions?": "Pouvez-vous m'aider avec les directions?",
          "What time is it now?": "Quelle heure est-il maintenant?",
        }
      };

      await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate API delay
      
      const translatedText = mockTranslations[selectedLanguage]?.[text] || 
                            `[${selectedLanguage} translation of: "${text}"]`;
      
      setTranslation(translatedText);
    } catch (error) {
      console.error('Translation failed:', error);
      Alert.alert('Error', 'Translation failed');
    } finally {
      setIsTranslating(false);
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

  const speakTranslation = () => {
    if (translation) {
      const selectedLang = languages.find(lang => lang.name === selectedLanguage);
      Speech.speak(translation, {
        language: selectedLang?.code || 'en',
        rate: 0.8,
      });
    }
  };

  const selectLanguage = (language) => {
    setSelectedLanguage(language);
    if (transcription) {
      translateText(transcription);
    }
  };

  const deleteRecording = (id) => {
    setRecordings(prev => prev.filter(rec => rec.id !== id));
  };

  if (hasPermission === null) {
    return (
      <SafeAreaView className="flex-1 bg-gray-50">
        <View className="bg-white px-6 py-4 flex-row items-center justify-between shadow-sm">
          <TouchableOpacity onPress={openDrawer} className="p-2 -ml-2">
            <Text className="text-2xl">☰</Text>
          </TouchableOpacity>
          <Text className="text-lg font-semibold text-gray-900">Audio Translator</Text>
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
          <Text className="text-lg font-semibold text-gray-900">Audio Translator</Text>
          <View className="w-8" />
        </View>
        <View className="flex-1 items-center justify-center px-6">
          <Text className="text-red-600 text-lg font-semibold mb-4">
            Microphone Permission Required
          </Text>
          <Text className="text-gray-600 text-base text-center mb-6">
            This app needs microphone access to record audio for translation.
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
        <Text className="text-lg font-semibold text-gray-900">Audio Translator</Text>
        <View className="w-8" />
      </View>

      <ScrollView className="flex-1">
        {/* Recording Controls */}
        <View className="mx-6 mt-6 mb-4">
          <View className="bg-white rounded-xl p-6 shadow-sm">
            <Text className="text-lg font-semibold text-gray-900 mb-6 text-center">
              Record & Translate
            </Text>
            
            {/* Record Button */}
            <View className="items-center mb-6">
              <TouchableOpacity
                onPress={isRecording ? stopRecording : startRecording}
                className={`w-24 h-24 rounded-full items-center justify-center ${
                  isRecording ? 'bg-red-500' : 'bg-blue-500'
                } shadow-lg`}
              >
                <Text className="text-white text-3xl">
                  {isRecording ? '⏹️' : '🎙️'}
                </Text>
              </TouchableOpacity>
              <Text className="text-gray-600 text-sm mt-3">
                {isRecording ? 'Tap to stop recording' : 'Tap to start recording'}
              </Text>
            </View>

            {/* Language Selection */}
            <Text className="text-gray-700 font-medium mb-3">Translate to:</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View className="flex-row space-x-2">
                {languages.map((lang) => (
                  <TouchableOpacity
                    key={lang.code}
                    onPress={() => selectLanguage(lang.name)}
                    className={`px-4 py-2 rounded-full flex-row items-center ${
                      selectedLanguage === lang.name
                        ? 'bg-blue-500'
                        : 'bg-gray-200'
                    }`}
                  >
                    <Text className="mr-2">{lang.flag}</Text>
                    <Text
                      className={`font-medium ${
                        selectedLanguage === lang.name
                          ? 'text-white'
                          : 'text-gray-700'
                      }`}
                    >
                      {lang.name}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>
          </View>
        </View>

        {/* Transcription & Translation */}
        {(transcription || translation) && (
          <View className="mx-6 mb-6">
            <View className="bg-white rounded-xl p-6 shadow-sm">
              <Text className="text-lg font-semibold text-gray-900 mb-4">
                Results
              </Text>
              
              {/* Original Text */}
              {transcription && (
                <View className="mb-4">
                  <Text className="text-gray-600 text-sm font-medium mb-2">
                    🇺🇸 Original (English)
                  </Text>
                  <View className="bg-gray-50 p-3 rounded-lg">
                    <Text className="text-gray-900">{transcription}</Text>
                  </View>
                </View>
              )}

              {/* Translation */}
              {isTranslating ? (
                <View className="items-center py-4">
                  <ActivityIndicator size="small" color="#2563eb" />
                  <Text className="text-gray-600 text-sm mt-2">Translating...</Text>
                </View>
              ) : translation ? (
                <View>
                  <View className="flex-row items-center justify-between mb-2">
                    <Text className="text-gray-600 text-sm font-medium">
                      {languages.find(l => l.name === selectedLanguage)?.flag} {selectedLanguage}
                    </Text>
                    <TouchableOpacity
                      onPress={speakTranslation}
                      className="bg-blue-100 p-2 rounded-full"
                    >
                      <Text>🔊</Text>
                    </TouchableOpacity>
                  </View>
                  <View className="bg-blue-50 p-3 rounded-lg">
                    <Text className="text-gray-900">{translation}</Text>
                  </View>
                </View>
              ) : null}
            </View>
          </View>
        )}

        {/* Recording History */}
        {recordings.length > 0 && (
          <View className="mx-6 mb-8">
            <Text className="text-lg font-semibold text-gray-900 mb-3">
              Recording History
            </Text>
            <View className="bg-white rounded-xl shadow-sm overflow-hidden">
              {recordings.map((rec, index) => (
                <View
                  key={rec.id}
                  className={`px-4 py-3 flex-row items-center justify-between ${
                    index !== recordings.length - 1 ? 'border-b border-gray-100' : ''
                  }`}
                >
                  <View className="flex-1">
                    <Text className="text-gray-900 font-medium">
                      Recording {recordings.length - index}
                    </Text>
                    <Text className="text-gray-500 text-sm">{rec.date}</Text>
                  </View>
                  <View className="flex-row items-center space-x-2">
                    <TouchableOpacity
                      onPress={() => playRecording(rec.uri)}
                      className="bg-blue-100 p-2 rounded-full"
                      disabled={isPlaying}
                    >
                      <Text>{isPlaying ? '⏸️' : '▶️'}</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() => deleteRecording(rec.id)}
                      className="bg-red-100 p-2 rounded-full"
                    >
                      <Text>🗑️</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ))}
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default AudioTranslateScreen;
