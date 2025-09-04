import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const CalculatorScreen = ({ navigation }) => {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState(null);
  const [operation, setOperation] = useState(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  const openDrawer = () => {
    navigation.openDrawer();
  };

  const inputNumber = (num) => {
    if (waitingForOperand) {
      setDisplay(String(num));
      setWaitingForOperand(false);
    } else {
      setDisplay(display === '0' ? String(num) : display + num);
    }
  };

  const inputDecimal = () => {
    if (waitingForOperand) {
      setDisplay('0.');
      setWaitingForOperand(false);
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.');
    }
  };

  const clear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(false);
  };

  const performOperation = (nextOperation) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(inputValue);
    } else if (operation) {
      const currentValue = previousValue || 0;
      const newValue = calculate(currentValue, inputValue, operation);

      setDisplay(String(newValue));
      setPreviousValue(newValue);
    }

    setWaitingForOperand(true);
    setOperation(nextOperation);
  };

  const calculate = (firstValue, secondValue, operation) => {
    switch (operation) {
      case '+':
        return firstValue + secondValue;
      case '-':
        return firstValue - secondValue;
      case '×':
        return firstValue * secondValue;
      case '÷':
        return firstValue / secondValue;
      case '=':
        return secondValue;
      default:
        return secondValue;
    }
  };

  const handleEquals = () => {
    const inputValue = parseFloat(display);

    if (previousValue !== null && operation) {
      const newValue = calculate(previousValue, inputValue, operation);
      setDisplay(String(newValue));
      setPreviousValue(null);
      setOperation(null);
      setWaitingForOperand(true);
    }
  };

  const Button = ({ title, onPress, style = '', textStyle = '' }) => (
    <TouchableOpacity
      onPress={onPress}
      className={`h-16 rounded-lg items-center justify-center ${style}`}
    >
      <Text className={`text-xl font-semibold ${textStyle}`}>
        {title}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView className="flex-1 bg-gray-900">
      {/* Header */}
      <View className="bg-gray-800 px-6 py-4 flex-row items-center justify-between">
        <TouchableOpacity onPress={openDrawer} className="p-2 -ml-2">
          <Text className="text-white text-2xl">☰</Text>
        </TouchableOpacity>
        <Text className="text-white text-lg font-semibold">Calculator</Text>
        <View className="w-8" />
      </View>

      {/* Display */}
      <View className="flex-1 justify-end p-6">
        <Text className="text-white text-right text-4xl font-light mb-8">
          {display}
        </Text>
      </View>

      {/* Buttons */}
      <View className="p-4">
        {/* Row 1 */}
        <View className="flex-row mb-2">
          <View className="flex-1 mr-2">
            <Button
              title="C"
              onPress={clear}
              style="bg-gray-600"
              textStyle="text-white"
            />
          </View>
          <View className="flex-1 mr-2">
            <Button
              title="±"
              onPress={() => setDisplay(String(-parseFloat(display)))}
              style="bg-gray-600"
              textStyle="text-white"
            />
          </View>
          <View className="flex-1 mr-2">
            <Button
              title="%"
              onPress={() => setDisplay(String(parseFloat(display) / 100))}
              style="bg-gray-600"
              textStyle="text-white"
            />
          </View>
          <View className="flex-1">
            <Button
              title="÷"
              onPress={() => performOperation('÷')}
              style="bg-orange-500"
              textStyle="text-white"
            />
          </View>
        </View>

        {/* Row 2 */}
        <View className="flex-row mb-2">
          <View className="flex-1 mr-2">
            <Button
              title="7"
              onPress={() => inputNumber(7)}
              style="bg-gray-700"
              textStyle="text-white"
            />
          </View>
          <View className="flex-1 mr-2">
            <Button
              title="8"
              onPress={() => inputNumber(8)}
              style="bg-gray-700"
              textStyle="text-white"
            />
          </View>
          <View className="flex-1 mr-2">
            <Button
              title="9"
              onPress={() => inputNumber(9)}
              style="bg-gray-700"
              textStyle="text-white"
            />
          </View>
          <View className="flex-1">
            <Button
              title="×"
              onPress={() => performOperation('×')}
              style="bg-orange-500"
              textStyle="text-white"
            />
          </View>
        </View>

        {/* Row 3 */}
        <View className="flex-row mb-2">
          <View className="flex-1 mr-2">
            <Button
              title="4"
              onPress={() => inputNumber(4)}
              style="bg-gray-700"
              textStyle="text-white"
            />
          </View>
          <View className="flex-1 mr-2">
            <Button
              title="5"
              onPress={() => inputNumber(5)}
              style="bg-gray-700"
              textStyle="text-white"
            />
          </View>
          <View className="flex-1 mr-2">
            <Button
              title="6"
              onPress={() => inputNumber(6)}
              style="bg-gray-700"
              textStyle="text-white"
            />
          </View>
          <View className="flex-1">
            <Button
              title="-"
              onPress={() => performOperation('-')}
              style="bg-orange-500"
              textStyle="text-white"
            />
          </View>
        </View>

        {/* Row 4 */}
        <View className="flex-row mb-2">
          <View className="flex-1 mr-2">
            <Button
              title="1"
              onPress={() => inputNumber(1)}
              style="bg-gray-700"
              textStyle="text-white"
            />
          </View>
          <View className="flex-1 mr-2">
            <Button
              title="2"
              onPress={() => inputNumber(2)}
              style="bg-gray-700"
              textStyle="text-white"
            />
          </View>
          <View className="flex-1 mr-2">
            <Button
              title="3"
              onPress={() => inputNumber(3)}
              style="bg-gray-700"
              textStyle="text-white"
            />
          </View>
          <View className="flex-1">
            <Button
              title="+"
              onPress={() => performOperation('+')}
              style="bg-orange-500"
              textStyle="text-white"
            />
          </View>
        </View>

        {/* Row 5 */}
        <View className="flex-row">
          <View className="flex-2 mr-2">
            <Button
              title="0"
              onPress={() => inputNumber(0)}
              style="bg-gray-700"
              textStyle="text-white"
            />
          </View>
          <View className="flex-1 mr-2">
            <Button
              title="."
              onPress={inputDecimal}
              style="bg-gray-700"
              textStyle="text-white"
            />
          </View>
          <View className="flex-1">
            <Button
              title="="
              onPress={handleEquals}
              style="bg-orange-500"
              textStyle="text-white"
            />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default CalculatorScreen;
