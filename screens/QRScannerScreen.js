import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Alert,
  StyleSheet,
  Dimensions,
  Linking,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Platform-specific imports
let Camera, BarCodeScanner;
try {
  if (Platform.OS !== 'web') {
    Camera = require('expo-camera').Camera;
    BarCodeScanner = require('expo-barcode-scanner').BarCodeScanner;
  }
} catch (error) {
  console.log('Camera or BarCodeScanner not available:', error);
}

const { width } = Dimensions.get('window');

const QRScannerScreen = ({ navigation }) => {
  const [hasPermission, setHasPermission] = useState(null);
  const [scanned, setScanned] = useState(false);
  const [scanResult, setScanResult] = useState('');
  const [cameraReady, setCameraReady] = useState(false);

  useEffect(() => {
    if (Platform.OS !== 'web' && BarCodeScanner) {
      getBarCodeScannerPermissions();
    }
  }, []);

  const getBarCodeScannerPermissions = async () => {
    if (Platform.OS === 'web' || !BarCodeScanner) {
      setHasPermission(false);
      return;
    }
    
    try {
      const { status } = await BarCodeScanner.requestPermissionsAsync();
      setHasPermission(status === 'granted');
    } catch (error) {
      console.log('Permission error:', error);
      setHasPermission(false);
    }
  };

  // Platform-safe component check
  const [cameraAvailable, setCameraAvailable] = useState(Platform.OS !== 'web');

  useEffect(() => {
    if (Platform.OS === 'web') {
      setCameraAvailable(false);
    } else {
      // Check if BarCodeScanner is available
      setCameraAvailable(!!BarCodeScanner);
    }
  }, []);

  const openDrawer = () => {
    navigation.openDrawer();
  };

  const handleBarCodeScanned = ({ type, data }) => {
    setScanned(true);
    setScanResult(data);
    
    Alert.alert(
      'QR Code Scanned!',
      `Type: ${type}\nData: ${data}`,
      [
        {
          text: 'Scan Again',
          onPress: () => setScanned(false),
        },
        {
          text: 'Copy to Clipboard',
          onPress: () => {
            // In a real app, you'd use Clipboard API
            Alert.alert('Info', 'Clipboard functionality would be implemented here');
          },
        },
        {
          text: 'Open Link',
          onPress: () => openLink(data),
          style: 'default',
        },
      ]
    );
  };

  const openLink = async (url) => {
    try {
      if (url.startsWith('http://') || url.startsWith('https://')) {
        const supported = await Linking.canOpenURL(url);
        if (supported) {
          await Linking.openURL(url);
        } else {
          Alert.alert('Error', 'Cannot open this URL');
        }
      } else {
        Alert.alert('Info', 'This is not a valid URL');
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to open link');
    }
  };

  const resetScanner = () => {
    setScanned(false);
    setScanResult('');
  };

  if (hasPermission === null) {
    return (
      <SafeAreaView className="flex-1 bg-gray-50">
        <View className="bg-white px-6 py-4 flex-row items-center justify-between shadow-sm">
          <TouchableOpacity onPress={openDrawer} className="p-2 -ml-2">
            <Text className="text-2xl">☰</Text>
          </TouchableOpacity>
          <Text className="text-lg font-semibold text-gray-900">QR Scanner</Text>
          <View className="w-8" />
        </View>
        <View className="flex-1 items-center justify-center">
          <Text className="text-gray-600 text-base">Requesting camera permission...</Text>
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
          <Text className="text-lg font-semibold text-gray-900">QR Scanner</Text>
          <View className="w-8" />
        </View>
        <View className="flex-1 items-center justify-center px-6">
          <Text className="text-red-600 text-lg font-semibold mb-4">
            {Platform.OS === 'web' ? 'QR Scanner Not Available' : 'Camera Permission Required'}
          </Text>
          <Text className="text-gray-600 text-base text-center mb-6">
            {Platform.OS === 'web' 
              ? 'QR Scanner is not available on web platform. Please use a mobile device to access camera scanning features.'
              : 'This app needs camera access to scan QR codes. Please enable camera permission in your device settings.'
            }
          </Text>
          {Platform.OS !== 'web' && (
            <TouchableOpacity
              onPress={getBarCodeScannerPermissions}
              className="bg-blue-600 px-6 py-3 rounded-lg"
            >
              <Text className="text-white font-semibold">Request Permission</Text>
            </TouchableOpacity>
          )}
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-black">
      {/* Header */}
      <View className="bg-white px-6 py-4 flex-row items-center justify-between">
        <TouchableOpacity onPress={openDrawer} className="p-2 -ml-2">
          <Text className="text-2xl">☰</Text>
        </TouchableOpacity>
        <Text className="text-lg font-semibold text-gray-900">QR Scanner</Text>
        <TouchableOpacity onPress={resetScanner} className="p-2 -mr-2">
          <Text className="text-blue-600 font-medium">Reset</Text>
        </TouchableOpacity>
      </View>

      {/* Camera View */}
      <View className="flex-1">
        {Platform.OS === 'web' ? (
          <View style={StyleSheet.absoluteFillObject} className="bg-gray-800 justify-center items-center">
            <Text className="text-white text-lg text-center px-8">
              QR Scanner is not available on web platform.{'\n'}
              Please use a mobile device.
            </Text>
          </View>
        ) : (
          BarCodeScanner ? (
            <BarCodeScanner
              onBarCodeScanned={scanned ? undefined : handleBarCodeScanned}
              style={StyleSheet.absoluteFillObject}
            />
          ) : (
            <View style={StyleSheet.absoluteFillObject} className="bg-gray-800 justify-center items-center">
              <Text className="text-white text-lg text-center px-8">
                Camera scanner is not available.{'\n'}
                Please check your device compatibility.
              </Text>
            </View>
          )
        )}
        
        {/* Scanning Overlay */}
        <View className="flex-1 justify-center items-center">
          {/* Top overlay */}
          <View style={styles.topOverlay} />
          
          {/* Middle section with scanning frame */}
          <View style={styles.middleSection}>
            <View style={styles.sideOverlay} />
            <View style={styles.scanningFrame}>
              <View style={styles.corner} />
              <View style={[styles.corner, styles.topRight]} />
              <View style={[styles.corner, styles.bottomLeft]} />
              <View style={[styles.corner, styles.bottomRight]} />
            </View>
            <View style={styles.sideOverlay} />
          </View>
          
          {/* Bottom overlay */}
          <View style={styles.bottomOverlay}>
            <View className="items-center mt-8">
              <Text className="text-white text-lg font-semibold mb-2">
                Scan QR Code
              </Text>
              <Text className="text-gray-300 text-base text-center px-8">
                Position the QR code within the frame to scan
              </Text>
              {scanResult ? (
                <View className="mt-6 bg-white bg-opacity-20 rounded-lg p-4 mx-8">
                  <Text className="text-white text-sm font-medium">Last Scan:</Text>
                  <Text className="text-white text-xs mt-1" numberOfLines={2}>
                    {scanResult}
                  </Text>
                </View>
              ) : null}
            </View>
          </View>
        </View>

        {/* Flash Toggle Button */}
        <View className="absolute bottom-20 right-6">
          <TouchableOpacity
            className="bg-white bg-opacity-20 rounded-full p-4"
            onPress={() => Alert.alert('Info', 'Flash toggle would be implemented here')}
          >
            <Text className="text-white text-2xl">💡</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const scannerSize = width * 0.7;

const styles = StyleSheet.create({
  topOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    width: '100%',
  },
  middleSection: {
    flexDirection: 'row',
    height: scannerSize,
  },
  sideOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
  },
  scanningFrame: {
    width: scannerSize,
    height: scannerSize,
    position: 'relative',
  },
  corner: {
    position: 'absolute',
    width: 30,
    height: 30,
    borderColor: '#fff',
    top: 0,
    left: 0,
    borderTopWidth: 3,
    borderLeftWidth: 3,
  },
  topRight: {
    top: 0,
    right: 0,
    left: 'auto',
    borderTopWidth: 3,
    borderRightWidth: 3,
    borderLeftWidth: 0,
  },
  bottomLeft: {
    bottom: 0,
    top: 'auto',
    borderBottomWidth: 3,
    borderLeftWidth: 3,
    borderTopWidth: 0,
  },
  bottomRight: {
    bottom: 0,
    right: 0,
    top: 'auto',
    left: 'auto',
    borderBottomWidth: 3,
    borderRightWidth: 3,
    borderTopWidth: 0,
    borderLeftWidth: 0,
  },
  bottomOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    width: '100%',
  },
});

export default QRScannerScreen;
