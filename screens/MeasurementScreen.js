import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const MeasurementScreen = ({ navigation }) => {
  const [selectedCategory, setSelectedCategory] = useState('length');
  const [fromUnit, setFromUnit] = useState('');
  const [toUnit, setToUnit] = useState('');
  const [inputValue, setInputValue] = useState('');
  const [result, setResult] = useState('');

  const openDrawer = () => {
    navigation.openDrawer();
  };

  // Conversion categories and their units
  const conversionData = {
    length: {
      title: 'Length',
      icon: '📏',
      units: {
        meter: { name: 'Meter', symbol: 'm', toMeter: 1 },
        kilometer: { name: 'Kilometer', symbol: 'km', toMeter: 1000 },
        centimeter: { name: 'Centimeter', symbol: 'cm', toMeter: 0.01 },
        millimeter: { name: 'Millimeter', symbol: 'mm', toMeter: 0.001 },
        inch: { name: 'Inch', symbol: 'in', toMeter: 0.0254 },
        foot: { name: 'Foot', symbol: 'ft', toMeter: 0.3048 },
        yard: { name: 'Yard', symbol: 'yd', toMeter: 0.9144 },
        mile: { name: 'Mile', symbol: 'mi', toMeter: 1609.344 },
      }
    },
    weight: {
      title: 'Weight',
      icon: '⚖️',
      units: {
        kilogram: { name: 'Kilogram', symbol: 'kg', toKilogram: 1 },
        gram: { name: 'Gram', symbol: 'g', toKilogram: 0.001 },
        pound: { name: 'Pound', symbol: 'lb', toKilogram: 0.453592 },
        ounce: { name: 'Ounce', symbol: 'oz', toKilogram: 0.0283495 },
        ton: { name: 'Ton', symbol: 't', toKilogram: 1000 },
        stone: { name: 'Stone', symbol: 'st', toKilogram: 6.35029 },
      }
    },
    temperature: {
      title: 'Temperature',
      icon: '🌡️',
      units: {
        celsius: { name: 'Celsius', symbol: '°C' },
        fahrenheit: { name: 'Fahrenheit', symbol: '°F' },
        kelvin: { name: 'Kelvin', symbol: 'K' },
      }
    },
    volume: {
      title: 'Volume',
      icon: '🥤',
      units: {
        liter: { name: 'Liter', symbol: 'L', toLiter: 1 },
        milliliter: { name: 'Milliliter', symbol: 'mL', toLiter: 0.001 },
        gallon: { name: 'Gallon (US)', symbol: 'gal', toLiter: 3.78541 },
        quart: { name: 'Quart', symbol: 'qt', toLiter: 0.946353 },
        pint: { name: 'Pint', symbol: 'pt', toLiter: 0.473176 },
        cup: { name: 'Cup', symbol: 'cup', toLiter: 0.236588 },
        fluidOunce: { name: 'Fluid Ounce', symbol: 'fl oz', toLiter: 0.0295735 },
      }
    },
    area: {
      title: 'Area',
      icon: '🟩',
      units: {
        squareMeter: { name: 'Square Meter', symbol: 'm²', toSquareMeter: 1 },
        squareKilometer: { name: 'Square Kilometer', symbol: 'km²', toSquareMeter: 1000000 },
        squareCentimeter: { name: 'Square Centimeter', symbol: 'cm²', toSquareMeter: 0.0001 },
        squareFoot: { name: 'Square Foot', symbol: 'ft²', toSquareMeter: 0.092903 },
        squareInch: { name: 'Square Inch', symbol: 'in²', toSquareMeter: 0.00064516 },
        acre: { name: 'Acre', symbol: 'ac', toSquareMeter: 4046.86 },
        hectare: { name: 'Hectare', symbol: 'ha', toSquareMeter: 10000 },
      }
    },
    time: {
      title: 'Time',
      icon: '⏰',
      units: {
        second: { name: 'Second', symbol: 's', toSecond: 1 },
        minute: { name: 'Minute', symbol: 'min', toSecond: 60 },
        hour: { name: 'Hour', symbol: 'h', toSecond: 3600 },
        day: { name: 'Day', symbol: 'd', toSecond: 86400 },
        week: { name: 'Week', symbol: 'wk', toSecond: 604800 },
        month: { name: 'Month', symbol: 'mo', toSecond: 2629746 },
        year: { name: 'Year', symbol: 'yr', toSecond: 31556952 },
      }
    },
    speed: {
      title: 'Speed',
      icon: '🏃',
      units: {
        meterPerSecond: { name: 'Meter/Second', symbol: 'm/s', toMeterPerSecond: 1 },
        kilometerPerHour: { name: 'Kilometer/Hour', symbol: 'km/h', toMeterPerSecond: 0.277778 },
        milePerHour: { name: 'Mile/Hour', symbol: 'mph', toMeterPerSecond: 0.44704 },
        knot: { name: 'Knot', symbol: 'kn', toMeterPerSecond: 0.514444 },
        footPerSecond: { name: 'Foot/Second', symbol: 'ft/s', toMeterPerSecond: 0.3048 },
      }
    },
    energy: {
      title: 'Energy',
      icon: '⚡',
      units: {
        joule: { name: 'Joule', symbol: 'J', toJoule: 1 },
        kilojoule: { name: 'Kilojoule', symbol: 'kJ', toJoule: 1000 },
        calorie: { name: 'Calorie', symbol: 'cal', toJoule: 4.184 },
        kilocalorie: { name: 'Kilocalorie', symbol: 'kcal', toJoule: 4184 },
        wattHour: { name: 'Watt Hour', symbol: 'Wh', toJoule: 3600 },
        kilowattHour: { name: 'Kilowatt Hour', symbol: 'kWh', toJoule: 3600000 },
      }
    }
  };

  // Conversion functions
  const convertTemperature = (value, from, to) => {
    let celsius;
    
    // Convert to Celsius first
    switch (from) {
      case 'celsius':
        celsius = value;
        break;
      case 'fahrenheit':
        celsius = (value - 32) * 5/9;
        break;
      case 'kelvin':
        celsius = value - 273.15;
        break;
      default:
        return 0;
    }

    // Convert from Celsius to target
    switch (to) {
      case 'celsius':
        return celsius;
      case 'fahrenheit':
        return (celsius * 9/5) + 32;
      case 'kelvin':
        return celsius + 273.15;
      default:
        return 0;
    }
  };

  const convertUnits = (value, from, to, category) => {
    if (!value || isNaN(value)) return '';

    const numValue = parseFloat(value);
    
    if (category === 'temperature') {
      return convertTemperature(numValue, from, to).toFixed(4);
    }

    const categoryData = conversionData[category];
    const fromUnit = categoryData.units[from];
    const toUnit = categoryData.units[to];

    if (!fromUnit || !toUnit) return '';

    let baseValue;
    let convertedValue;

    // Get conversion key based on category
    const conversionKey = Object.keys(fromUnit).find(key => 
      key.startsWith('to') && key !== 'name' && key !== 'symbol'
    );

    if (!conversionKey) return '';

    // Convert to base unit
    baseValue = numValue * fromUnit[conversionKey];
    
    // Convert from base unit to target unit
    convertedValue = baseValue / toUnit[conversionKey];

    return convertedValue.toFixed(6).replace(/\.?0+$/, '');
  };

  const handleConvert = () => {
    if (!inputValue || !fromUnit || !toUnit) {
      setResult('');
      return;
    }

    const convertedValue = convertUnits(inputValue, fromUnit, toUnit, selectedCategory);
    setResult(convertedValue);
  };

  const CategoryButton = ({ category, data }) => (
    <TouchableOpacity
      onPress={() => {
        setSelectedCategory(category);
        setFromUnit('');
        setToUnit('');
        setInputValue('');
        setResult('');
      }}
      className={`m-1 px-4 py-3 rounded-lg ${
        selectedCategory === category 
          ? 'bg-blue-600' 
          : 'bg-gray-200'
      }`}
    >
      <View className="items-center">
        <Text className="text-lg mb-1">{data.icon}</Text>
        <Text className={`text-xs font-medium ${
          selectedCategory === category 
            ? 'text-white' 
            : 'text-gray-700'
        }`}>
          {data.title}
        </Text>
      </View>
    </TouchableOpacity>
  );

  const UnitSelector = ({ value, onSelect, placeholder }) => {
    const units = conversionData[selectedCategory]?.units || {};
    
    return (
      <View className="mb-4">
        <Text className="text-gray-700 text-sm font-medium mb-2">{placeholder}</Text>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          className="flex-row"
        >
          {Object.entries(units).map(([key, unit]) => (
            <TouchableOpacity
              key={key}
              onPress={() => onSelect(key)}
              className={`mr-2 px-3 py-2 rounded-lg border ${
                value === key 
                  ? 'bg-blue-100 border-blue-500' 
                  : 'bg-white border-gray-300'
              }`}
            >
              <Text className={`text-sm ${
                value === key 
                  ? 'text-blue-700 font-medium' 
                  : 'text-gray-700'
              }`}>
                {unit.name}
              </Text>
              <Text className={`text-xs ${
                value === key 
                  ? 'text-blue-500' 
                  : 'text-gray-500'
              }`}>
                {unit.symbol}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    );
  };

  React.useEffect(() => {
    handleConvert();
  }, [inputValue, fromUnit, toUnit, selectedCategory]);

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      {/* Header */}
      <View className="bg-white px-6 py-4 flex-row items-center justify-between shadow-sm">
        <TouchableOpacity onPress={openDrawer} className="p-2 -ml-2">
          <Text className="text-gray-700 text-2xl">☰</Text>
        </TouchableOpacity>
        <Text className="text-gray-800 text-lg font-semibold">Measurements</Text>
        <View className="w-8" />
      </View>

      <ScrollView className="flex-1">
        {/* Category Selection */}
        <View className="bg-white p-4 mb-4">
          <Text className="text-gray-800 text-base font-semibold mb-3">
            Select Category
          </Text>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            className="flex-row"
          >
            {Object.entries(conversionData).map(([category, data]) => (
              <CategoryButton 
                key={category} 
                category={category} 
                data={data} 
              />
            ))}
          </ScrollView>
        </View>

        {/* Conversion Section */}
        <View className="bg-white p-4 mb-4">
          <Text className="text-gray-800 text-base font-semibold mb-4">
            Convert {conversionData[selectedCategory]?.title}
          </Text>

          {/* From Unit Selector */}
          <UnitSelector 
            value={fromUnit}
            onSelect={setFromUnit}
            placeholder="From Unit"
          />

          {/* Input Value */}
          <View className="mb-4">
            <Text className="text-gray-700 text-sm font-medium mb-2">Value</Text>
            <TextInput
              value={inputValue}
              onChangeText={setInputValue}
              placeholder="Enter value to convert"
              keyboardType="numeric"
              className="bg-gray-50 border border-gray-300 rounded-lg px-4 py-3 text-gray-800"
            />
          </View>

          {/* To Unit Selector */}
          <UnitSelector 
            value={toUnit}
            onSelect={setToUnit}
            placeholder="To Unit"
          />

          {/* Result */}
          {result && (
            <View className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <Text className="text-gray-700 text-sm font-medium mb-1">Result</Text>
              <Text className="text-blue-700 text-xl font-bold">
                {result} {conversionData[selectedCategory]?.units[toUnit]?.symbol}
              </Text>
              <Text className="text-gray-600 text-sm mt-1">
                {inputValue} {conversionData[selectedCategory]?.units[fromUnit]?.symbol} = {result} {conversionData[selectedCategory]?.units[toUnit]?.symbol}
              </Text>
            </View>
          )}
        </View>

        {/* Quick Conversions */}
        <View className="bg-white p-4 mb-4">
          <Text className="text-gray-800 text-base font-semibold mb-3">
            Quick Reference
          </Text>
          <View className="space-y-2">
            {selectedCategory === 'temperature' && (
              <>
                <View className="flex-row justify-between py-2 border-b border-gray-100">
                  <Text className="text-gray-600">Water freezes</Text>
                  <Text className="text-gray-800 font-medium">0°C = 32°F = 273.15K</Text>
                </View>
                <View className="flex-row justify-between py-2 border-b border-gray-100">
                  <Text className="text-gray-600">Room temperature</Text>
                  <Text className="text-gray-800 font-medium">20°C = 68°F = 293.15K</Text>
                </View>
                <View className="flex-row justify-between py-2">
                  <Text className="text-gray-600">Water boils</Text>
                  <Text className="text-gray-800 font-medium">100°C = 212°F = 373.15K</Text>
                </View>
              </>
            )}
            {selectedCategory === 'length' && (
              <>
                <View className="flex-row justify-between py-2 border-b border-gray-100">
                  <Text className="text-gray-600">1 meter</Text>
                  <Text className="text-gray-800 font-medium">3.28 feet = 39.37 inches</Text>
                </View>
                <View className="flex-row justify-between py-2 border-b border-gray-100">
                  <Text className="text-gray-600">1 kilometer</Text>
                  <Text className="text-gray-800 font-medium">0.621 miles = 3280.84 feet</Text>
                </View>
                <View className="flex-row justify-between py-2">
                  <Text className="text-gray-600">1 inch</Text>
                  <Text className="text-gray-800 font-medium">2.54 centimeters</Text>
                </View>
              </>
            )}
            {selectedCategory === 'weight' && (
              <>
                <View className="flex-row justify-between py-2 border-b border-gray-100">
                  <Text className="text-gray-600">1 kilogram</Text>
                  <Text className="text-gray-800 font-medium">2.20 pounds = 35.27 ounces</Text>
                </View>
                <View className="flex-row justify-between py-2 border-b border-gray-100">
                  <Text className="text-gray-600">1 pound</Text>
                  <Text className="text-gray-800 font-medium">0.453 kilograms = 16 ounces</Text>
                </View>
                <View className="flex-row justify-between py-2">
                  <Text className="text-gray-600">1 ton</Text>
                  <Text className="text-gray-800 font-medium">1000 kilograms = 2204.62 pounds</Text>
                </View>
              </>
            )}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default MeasurementScreen;
