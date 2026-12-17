import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

// Demo game only: play coins, no real money
const COLORS = ['red', 'blue', 'green', 'yellow', 'white', 'pink'];
const BET = 10;
const roll = () => COLORS[Math.floor(Math.random() * COLORS.length)];

export default function App() {
  const [coins, setCoins] = useState(100);
  const [dice, setDice] = useState(['red', 'blue', 'green']);
  const [message, setMessage] = useState('Pick a color');

  const play = (color) => {
    const result = [roll(), roll(), roll()];
    const matches = result.filter((c) => c === color).length;
    // win BET per match, lose BET if no match
    const change = matches > 0 ? BET * matches : -BET;
    setDice(result);
    setCoins(coins + change);
    setMessage(matches > 0 ? `You won ${change} play coins` : `You lost ${BET} play coins`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Color Game (Demo)</Text>
      <Text style={styles.text}>Play coins: {coins}</Text>

      <View style={styles.row}>
        {dice.map((color, i) => (
          <View key={i} style={[styles.die, { backgroundColor: color }]} />
        ))}
      </View>
      <Text style={styles.text}>{message}</Text>

      {coins >= BET ? (
        <View style={styles.row}>
          {COLORS.map((color) => (
            <Pressable key={color} onPress={() => play(color)} style={[styles.button, { backgroundColor: color }]}>
              <Text style={[styles.buttonText, ['yellow', 'white', 'pink'].includes(color) && styles.dark]}>{color}</Text>
            </Pressable>
          ))}
        </View>
      ) : (
        <Pressable style={styles.button} onPress={() => { setCoins(100); setMessage('Pick a color'); }}>
          <Text style={styles.buttonText}>Restart</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 16, backgroundColor: '#22303C' },
  title: { fontSize: 26, fontWeight: 'bold', color: 'white', marginBottom: 10 },
  text: { fontSize: 18, color: 'white', marginVertical: 10 },
  row: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' },
  die: { width: 70, height: 70, borderRadius: 12, margin: 6 },
  button: { minWidth: 96, padding: 16, margin: 5, borderRadius: 10, alignItems: 'center', backgroundColor: '#555555' },
  buttonText: { color: 'white', fontWeight: 'bold', textTransform: 'capitalize' },
  dark: { color: '#1B1B1B' },
});
