import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator } from 'react-native';

const CustomButton = ({ 
  title, 
  onPress, 
  loading = false, 
  variant = 'primary',
  disabled = false,
  ...props 
}) => {
  const getButtonStyles = () => {
    const baseStyles = 'py-3 px-6 rounded-lg flex-row items-center justify-center';
    
    if (disabled || loading) {
      return `${baseStyles} bg-gray-300`;
    }
    
    switch (variant) {
      case 'primary':
        return `${baseStyles} bg-blue-600`;
      case 'secondary':
        return `${baseStyles} bg-gray-600`;
      case 'outline':
        return `${baseStyles} border-2 border-blue-600 bg-transparent`;
      default:
        return `${baseStyles} bg-blue-600`;
    }
  };

  const getTextStyles = () => {
    if (disabled || loading) {
      return 'text-gray-500 font-semibold text-base';
    }
    
    switch (variant) {
      case 'primary':
        return 'text-white font-semibold text-base';
      case 'secondary':
        return 'text-white font-semibold text-base';
      case 'outline':
        return 'text-blue-600 font-semibold text-base';
      default:
        return 'text-white font-semibold text-base';
    }
  };

  return (
    <TouchableOpacity
      className={getButtonStyles()}
      onPress={onPress}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <ActivityIndicator 
          size="small" 
          color={variant === 'outline' ? '#2563eb' : '#ffffff'} 
          className="mr-2"
        />
      )}
      <Text className={getTextStyles()}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

export default CustomButton;
