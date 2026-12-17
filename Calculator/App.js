import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

const ROWS = [
  ['C', '⌫', '%', '÷'],
  ['7', '8', '9', '×'],
  ['4', '5', '6', '−'],
  ['1', '2', '3', '+'],
  ['0', '.', '='],
];
const OPERATORS = ['÷', '×', '−', '+'];

const calculate = (a, b, op) => {
  if (op === '÷' && b === 0) return 'Error';
  const result = op === '+' ? a + b : op === '−' ? a - b : op === '×' ? a * b : a / b;
  return String(parseFloat(result.toPrecision(12))); // avoids 0.30000000000000004
};

export default function App() {
  const [display, setDisplay] = useState('0');
  const [first, setFirst] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waiting, setWaiting] = useState(false); // waiting for the next number

  const clear = () => {
    setDisplay('0');
    setFirst(null);
    setOperator(null);
    setWaiting(false);
  };

  const press = (key) => {
    if (key === 'C' || display === 'Error') {
      clear();
      if (/\d/.test(key)) setDisplay(key);
    } else if (/\d/.test(key)) {
      setDisplay(waiting || display === '0' ? key : display + key);
      setWaiting(false);
    } else if (key === '.') {
      if (waiting) setDisplay('0.');
      else if (!display.includes('.')) setDisplay(display + '.');
      setWaiting(false);
    } else if (key === '⌫') {
      if (!waiting) setDisplay(display.slice(0, -1).replace(/^-?$/, '0'));
    } else if (key === '%') {
      setDisplay(String(Number(display) / 100));
      setWaiting(false);
    } else {
      // an operator or =
      let value = display;
      if (operator && !waiting) {
        value = calculate(first, Number(display), operator);
        setDisplay(value);
      }
      if (key === '=') {
        setFirst(null);
        setOperator(null);
      } else {
        setFirst(Number(value));
        setOperator(key);
      }
      setWaiting(true);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.display} numberOfLines={1} adjustsFontSizeToFit>
        {display}
      </Text>
      {ROWS.map((row) => (
        <View key={row[0]} style={styles.row}>
          {row.map((key) => (
            <Pressable
              key={key}
              onPress={() => press(key)}
              style={[
                styles.button,
                key === '0' && styles.zero,
                (OPERATORS.includes(key) || key === '=') && styles.operator,
              ]}
            >
              <Text style={styles.buttonText}>{key}</Text>
            </Pressable>
          ))}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'flex-end', padding: 12, paddingBottom: 32, backgroundColor: '#17212B' },
  display: { color: '#FFFFFF', fontSize: 64, textAlign: 'right', marginBottom: 20 },
  row: { flexDirection: 'row' },
  button: { flex: 1, height: 72, margin: 5, borderRadius: 16, backgroundColor: '#2C3B4A', alignItems: 'center', justifyContent: 'center' },
  zero: { flex: 2, marginRight: 10 },
  operator: { backgroundColor: '#1F7A64' },
  buttonText: { color: '#FFFFFF', fontSize: 28 },
});
