import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';
import AuthService from '../services/AuthService';

const RegisterScreen = ({ navigation, onLogin }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name || formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters long';
    }

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!AuthService.validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (!AuthService.validatePassword(formData.password)) {
      newErrors.password = 'Password must be at least 6 characters long';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (!acceptTerms) {
      newErrors.terms = 'You must accept the terms and conditions';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = async () => {
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    try {
      const result = await AuthService.register(formData);
      
      if (result.success) {
        Alert.alert(
          'Registration Successful',
          `Welcome, ${result.user.name}! Your account has been created.`,
          [
            {
              text: 'OK',
              onPress: () => {
                // Use the callback to update login state
                if (onLogin) {
                  onLogin();
                }
              }
            }
          ]
        );
      } else {
        Alert.alert('Registration Failed', result.error);
      }
    } catch (error) {
      Alert.alert('Error', 'An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  const navigateToLogin = () => {
    navigation.navigate('Login');
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          keyboardShouldPersistTaps="handled"
        >
          <View className="flex-1 justify-center px-6 py-8">
            {/* Header */}
            <View className="items-center mb-8">
              <Text className="text-3xl font-bold text-gray-900 mb-2">
                Create Account
              </Text>
              <Text className="text-gray-600 text-base text-center">
                Sign up to get started with MULTIDAX
              </Text>
            </View>

            {/* Register Form */}
            <View className="mb-6">
              <CustomInput
                label="Full Name"
                placeholder="Enter your full name"
                value={formData.name}
                onChangeText={(value) => handleInputChange('name', value)}
                autoCapitalize="words"
                error={errors.name}
              />

              <CustomInput
                label="Email Address"
                placeholder="Enter your email"
                value={formData.email}
                onChangeText={(value) => handleInputChange('email', value)}
                keyboardType="email-address"
                autoCapitalize="none"
                error={errors.email}
              />

              <CustomInput
                label="Password"
                placeholder="Create a password"
                value={formData.password}
                onChangeText={(value) => handleInputChange('password', value)}
                secureTextEntry
                error={errors.password}
              />

              <CustomInput
                label="Confirm Password"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChangeText={(value) => handleInputChange('confirmPassword', value)}
                secureTextEntry
                error={errors.confirmPassword}
              />

              {/* Terms and Conditions */}
              <View className="flex-row items-start mb-6">
                <TouchableOpacity
                  onPress={() => setAcceptTerms(!acceptTerms)}
                  className="mr-3 mt-1"
                >
                  <View className={`w-5 h-5 border-2 rounded ${
                    acceptTerms 
                      ? 'bg-blue-600 border-blue-600' 
                      : 'border-gray-300'
                  } items-center justify-center`}>
                    {acceptTerms && (
                      <Text className="text-white text-xs">✓</Text>
                    )}
                  </View>
                </TouchableOpacity>
                <View className="flex-1">
                  <Text className="text-gray-700 text-sm">
                    I agree to the{' '}
                    <Text className="text-blue-600 font-medium">
                      Terms of Service
                    </Text>{' '}
                    and{' '}
                    <Text className="text-blue-600 font-medium">
                      Privacy Policy
                    </Text>
                  </Text>
                  {errors.terms && (
                    <Text className="text-red-500 text-sm mt-1">
                      {errors.terms}
                    </Text>
                  )}
                </View>
              </View>

              {/* Register Button */}
              <CustomButton
                title="Create Account"
                onPress={handleRegister}
                loading={loading}
                variant="primary"
              />
            </View>

            {/* Divider */}
            <View className="flex-row items-center my-6">
              <View className="flex-1 h-px bg-gray-300" />
              <Text className="mx-4 text-gray-500 text-sm">OR</Text>
              <View className="flex-1 h-px bg-gray-300" />
            </View>

            {/* Social Register Buttons */}
            <View className="mb-6">
              <CustomButton
                title="Sign up with Google"
                onPress={() => Alert.alert('Info', 'Google signup not implemented yet')}
                variant="outline"
              />
            </View>

            {/* Login Link */}
            <View className="flex-row justify-center items-center">
              <Text className="text-gray-600 text-base">
                Already have an account?{' '}
              </Text>
              <TouchableOpacity onPress={navigateToLogin}>
                <Text className="text-blue-600 font-semibold text-base">
                  Sign In
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default RegisterScreen;
