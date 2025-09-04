import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Speech from 'expo-speech';

const TranslateScreen = ({ navigation }) => {
  const [inputText, setInputText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [isTranslating, setIsTranslating] = useState(false);
  const [sourceLanguage, setSourceLanguage] = useState('English');
  const [targetLanguage, setTargetLanguage] = useState('Spanish');
  const [translationHistory, setTranslationHistory] = useState([]);

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'es', name: 'Spanish', flag: '🇪🇸' },
    { code: 'fr', name: 'French', flag: '🇫🇷' },
    { code: 'de', name: 'German', flag: '🇩🇪' },
    { code: 'it', name: 'Italian', flag: '🇮🇹' },
    { code: 'pt', name: 'Portuguese', flag: '🇵🇹' },
    { code: 'zh', name: 'Chinese', flag: '🇨🇳' },
    { code: 'ja', name: 'Japanese', flag: '🇯🇵' },
    { code: 'ko', name: 'Korean', flag: '🇰🇷' },
    { code: 'ru', name: 'Russian', flag: '🇷🇺' },
    { code: 'ar', name: 'Arabic', flag: '🇸🇦' },
    { code: 'hi', name: 'Hindi', flag: '🇮🇳' },
  ];

  // Mock translation database
  const mockTranslations = {
    'English-Spanish': {
      'Hello': 'Hola',
      'How are you?': '¿Cómo estás?',
      'Good morning': 'Buenos días',
      'Thank you': 'Gracias',
      'Please': 'Por favor',
      'Goodbye': 'Adiós',
      'I love you': 'Te amo',
      'Where is the bathroom?': '¿Dónde está el baño?',
      'How much does it cost?': '¿Cuánto cuesta?',
      'I don\'t understand': 'No entiendo',
    },
    'English-French': {
      'Hello': 'Bonjour',
      'How are you?': 'Comment allez-vous?',
      'Good morning': 'Bonjour',
      'Thank you': 'Merci',
      'Please': 'S\'il vous plaît',
      'Goodbye': 'Au revoir',
      'I love you': 'Je t\'aime',
      'Where is the bathroom?': 'Où sont les toilettes?',
      'How much does it cost?': 'Combien ça coûte?',
      'I don\'t understand': 'Je ne comprends pas',
    },
    'English-German': {
      'Hello': 'Hallo',
      'How are you?': 'Wie geht es dir?',
      'Good morning': 'Guten Morgen',
      'Thank you': 'Danke',
      'Please': 'Bitte',
      'Goodbye': 'Auf Wiedersehen',
      'I love you': 'Ich liebe dich',
      'Where is the bathroom?': 'Wo ist die Toilette?',
      'How much does it cost?': 'Wie viel kostet das?',
      'I don\'t understand': 'Ich verstehe nicht',
    },
  };

  const openDrawer = () => {
    navigation.openDrawer();
  };

  const translateText = async () => {
    if (!inputText.trim()) {
      Alert.alert('Input Required', 'Please enter text to translate');
      return;
    }

    setIsTranslating(true);
    
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const translationKey = `${sourceLanguage}-${targetLanguage}`;
      const translations = mockTranslations[translationKey];
      
      let result = translations?.[inputText.trim()] || 
                  `[${targetLanguage} translation of: "${inputText}"]`;
      
      setTranslatedText(result);
      
      // Add to history
      const historyItem = {
        id: Date.now(),
        original: inputText.trim(),
        translated: result,
        sourceLanguage,
        targetLanguage,
        timestamp: new Date().toLocaleString(),
      };
      
      setTranslationHistory(prev => [historyItem, ...prev.slice(0, 9)]); // Keep last 10
      
    } catch (error) {
      console.error('Translation failed:', error);
      Alert.alert('Error', 'Translation failed. Please try again.');
    } finally {
      setIsTranslating(false);
    }
  };

  const speakText = (text, languageCode) => {
    if (text) {
      Speech.speak(text, {
        language: languageCode,
        rate: 0.8,
      });
    }
  };

  const swapLanguages = () => {
    const tempLang = sourceLanguage;
    setSourceLanguage(targetLanguage);
    setTargetLanguage(tempLang);
    
    // Swap texts too
    const tempText = inputText;
    setInputText(translatedText);
    setTranslatedText(tempText);
  };

  const clearAll = () => {
    setInputText('');
    setTranslatedText('');
  };

  const getLanguageCode = (languageName) => {
    return languages.find(lang => lang.name === languageName)?.code || 'en';
  };

  const getLanguageFlag = (languageName) => {
    return languages.find(lang => lang.name === languageName)?.flag || '🌐';
  };

  const commonPhrases = [
    'Hello',
    'How are you?',
    'Thank you',
    'Please',
    'Goodbye',
    'Where is the bathroom?',
    'How much does it cost?',
    'I don\'t understand',
  ];

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      {/* Header */}
      <View className="bg-white px-6 py-4 flex-row items-center justify-between shadow-sm">
        <TouchableOpacity onPress={openDrawer} className="p-2 -ml-2">
          <Text className="text-2xl">☰</Text>
        </TouchableOpacity>
        <Text className="text-lg font-semibold text-gray-900">Translator</Text>
        <TouchableOpacity onPress={clearAll} className="p-2 -mr-2">
          <Text className="text-blue-600 font-medium">Clear</Text>
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1">
        {/* Language Selection */}
        <View className="mx-6 mt-6 mb-4">
          <View className="bg-white rounded-xl p-6 shadow-sm">
            <View className="flex-row items-center justify-between mb-4">
              {/* Source Language */}
              <TouchableOpacity className="flex-1 bg-blue-50 p-4 rounded-lg mr-2">
                <View className="items-center">
                  <Text className="text-2xl mb-1">
                    {getLanguageFlag(sourceLanguage)}
                  </Text>
                  <Text className="text-blue-600 font-semibold">{sourceLanguage}</Text>
                </View>
              </TouchableOpacity>

              {/* Swap Button */}
              <TouchableOpacity
                onPress={swapLanguages}
                className="bg-gray-100 p-3 rounded-full mx-2"
              >
                <Text className="text-lg">🔄</Text>
              </TouchableOpacity>

              {/* Target Language */}
              <TouchableOpacity className="flex-1 bg-green-50 p-4 rounded-lg ml-2">
                <View className="items-center">
                  <Text className="text-2xl mb-1">
                    {getLanguageFlag(targetLanguage)}
                  </Text>
                  <Text className="text-green-600 font-semibold">{targetLanguage}</Text>
                </View>
              </TouchableOpacity>
            </View>

            {/* Language Picker */}
            <Text className="text-gray-700 font-medium mb-3">Select Languages:</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View className="flex-row space-x-2">
                {languages.map((lang) => (
                  <TouchableOpacity
                    key={lang.code}
                    onPress={() => {
                      // Simple toggle - if it's source, make it target, otherwise make it source
                      if (sourceLanguage === lang.name) {
                        setTargetLanguage(lang.name);
                      } else {
                        setSourceLanguage(lang.name);
                      }
                    }}
                    className={`px-3 py-2 rounded-full flex-row items-center ${
                      sourceLanguage === lang.name || targetLanguage === lang.name
                        ? 'bg-blue-500'
                        : 'bg-gray-200'
                    }`}
                  >
                    <Text className="mr-1">{lang.flag}</Text>
                    <Text
                      className={`text-sm font-medium ${
                        sourceLanguage === lang.name || targetLanguage === lang.name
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

        {/* Input Section */}
        <View className="mx-6 mb-4">
          <View className="bg-white rounded-xl p-6 shadow-sm">
            <View className="flex-row items-center justify-between mb-3">
              <Text className="text-gray-700 font-medium">
                {getLanguageFlag(sourceLanguage)} Enter text to translate
              </Text>
              <TouchableOpacity
                onPress={() => speakText(inputText, getLanguageCode(sourceLanguage))}
                className="bg-blue-100 p-2 rounded-full"
                disabled={!inputText.trim()}
              >
                <Text>🔊</Text>
              </TouchableOpacity>
            </View>
            <TextInput
              className="border border-gray-200 rounded-lg p-4 text-gray-900 text-base min-h-24"
              placeholder={`Type in ${sourceLanguage}...`}
              value={inputText}
              onChangeText={setInputText}
              multiline
              textAlignVertical="top"
            />
          </View>
        </View>

        {/* Translate Button */}
        <View className="mx-6 mb-4">
          <TouchableOpacity
            onPress={translateText}
            disabled={isTranslating || !inputText.trim()}
            className={`py-4 rounded-xl flex-row items-center justify-center ${
              isTranslating || !inputText.trim() 
                ? 'bg-gray-300' 
                : 'bg-blue-600'
            }`}
          >
            {isTranslating ? (
              <>
                <ActivityIndicator size="small" color="white" className="mr-2" />
                <Text className="text-white font-semibold text-base">Translating...</Text>
              </>
            ) : (
              <Text className="text-white font-semibold text-base">
                🌐 Translate
              </Text>
            )}
          </TouchableOpacity>
        </View>

        {/* Translation Result */}
        {translatedText && (
          <View className="mx-6 mb-6">
            <View className="bg-white rounded-xl p-6 shadow-sm">
              <View className="flex-row items-center justify-between mb-3">
                <Text className="text-gray-700 font-medium">
                  {getLanguageFlag(targetLanguage)} Translation
                </Text>
                <TouchableOpacity
                  onPress={() => speakText(translatedText, getLanguageCode(targetLanguage))}
                  className="bg-green-100 p-2 rounded-full"
                >
                  <Text>🔊</Text>
                </TouchableOpacity>
              </View>
              <View className="bg-green-50 p-4 rounded-lg">
                <Text className="text-gray-900 text-base">{translatedText}</Text>
              </View>
            </View>
          </View>
        )}

        {/* Common Phrases */}
        <View className="mx-6 mb-6">
          <Text className="text-lg font-semibold text-gray-900 mb-3">
            Common Phrases
          </Text>
          <View className="bg-white rounded-xl p-4 shadow-sm">
            <View className="flex-row flex-wrap">
              {commonPhrases.map((phrase, index) => (
                <TouchableOpacity
                  key={index}
                  onPress={() => setInputText(phrase)}
                  className="bg-gray-100 px-3 py-2 rounded-full mr-2 mb-2"
                >
                  <Text className="text-gray-700 text-sm">{phrase}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>

        {/* Translation History */}
        {translationHistory.length > 0 && (
          <View className="mx-6 mb-8">
            <Text className="text-lg font-semibold text-gray-900 mb-3">
              Recent Translations
            </Text>
            <View className="bg-white rounded-xl shadow-sm overflow-hidden">
              {translationHistory.slice(0, 5).map((item, index) => (
                <TouchableOpacity
                  key={item.id}
                  onPress={() => {
                    setInputText(item.original);
                    setTranslatedText(item.translated);
                    setSourceLanguage(item.sourceLanguage);
                    setTargetLanguage(item.targetLanguage);
                  }}
                  className={`p-4 ${
                    index !== Math.min(translationHistory.length, 5) - 1 
                      ? 'border-b border-gray-100' 
                      : ''
                  }`}
                >
                  <View className="flex-row items-start justify-between">
                    <View className="flex-1">
                      <Text className="text-gray-900 font-medium mb-1">
                        {item.original}
                      </Text>
                      <Text className="text-blue-600 mb-2">
                        {item.translated}
                      </Text>
                      <Text className="text-gray-400 text-xs">
                        {getLanguageFlag(item.sourceLanguage)} → {getLanguageFlag(item.targetLanguage)} • {item.timestamp}
                      </Text>
                    </View>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default TranslateScreen;
