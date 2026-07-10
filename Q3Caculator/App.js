import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import styles from './style';

const App = () => {
  const [displayValue, setDisplayValue] = useState('0');
  const [operator, setOperator] = useState(null);
  const [firstValue, setFirstValue] = useState('');

  // Nhập số
  const handleNumberInput = (num) => {
    if (displayValue === '0') {
      setDisplayValue(num.toString());
    } else {
      setDisplayValue(displayValue + num.toString());
    }
  };

  // Chọn phép toán
  const handleOperator = (op) => {
    setOperator(op);
    setFirstValue(displayValue);
    setDisplayValue('0');
  };

  // Tính kết quả
  const calculateResult = () => {
    const first = parseFloat(firstValue);
    const second = parseFloat(displayValue);
    let result = 0;

    switch (operator) {
      case '+':
        result = first + second;
        break;
      case '-':
        result = first - second;
        break;
      case '*':
        result = first * second;
        break;
      case '/':
        result = second !== 0 ? first / second : 'Error';
        break;
      default:
        return;
    }

    setDisplayValue(result.toString());
    setOperator(null);
    setFirstValue('');
  };

  // Xóa màn hình
  const clearDisplay = () => {
    setDisplayValue('0');
    setOperator(null);
    setFirstValue('');
  };

  const renderButton = (label, onPress, customStyle = {}, customTextStyle = {}) => (
    <TouchableOpacity style={[styles.button, customStyle]} onPress={onPress}>
      <Text style={[styles.buttonText, customTextStyle]}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.display}>{displayValue}</Text>

      <View style={styles.buttonRow}>
        {renderButton('7', () => handleNumberInput(7))}
        {renderButton('8', () => handleNumberInput(8))}
        {renderButton('9', () => handleNumberInput(9))}
        {renderButton('/', () => handleOperator('/'), styles.operatorButton, styles.operatorText)}
      </View>

      <View style={styles.buttonRow}>
        {renderButton('4', () => handleNumberInput(4))}
        {renderButton('5', () => handleNumberInput(5))}
        {renderButton('6', () => handleNumberInput(6))}
        {renderButton('*', () => handleOperator('*'), styles.operatorButton, styles.operatorText)}
      </View>

      <View style={styles.buttonRow}>
        {renderButton('1', () => handleNumberInput(1))}
        {renderButton('2', () => handleNumberInput(2))}
        {renderButton('3', () => handleNumberInput(3))}
        {renderButton('-', () => handleOperator('-'), styles.operatorButton, styles.operatorText)}
      </View>

      <View style={styles.buttonRow}>
        {renderButton('C', clearDisplay)}
        {renderButton('0', () => handleNumberInput(0))}
        {renderButton('=', calculateResult, styles.operatorButton, styles.operatorText)}
        {renderButton('+', () => handleOperator('+'), styles.operatorButton, styles.operatorText)}
      </View>
    </View>
  );
};

export default App;