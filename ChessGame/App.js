import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { startBoard, colorOf, makeMove, inCheck, legalMoves, hasMoves } from './chessRules';

const ICONS = { k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' };
const NAMES = { w: 'White', b: 'Black' };

export default function App() {
  const [board, setBoard] = useState(startBoard);
  const [turn, setTurn] = useState('w');
  const [selected, setSelected] = useState(null);

  const moves = selected === null ? [] : legalMoves(board, selected);
  const check = inCheck(board, turn);
  const over = !hasMoves(board, turn);

  let status = `${NAMES[turn]}'s turn${check ? ' (Check!)' : ''}`;
  if (over) status = check ? `Checkmate! ${NAMES[turn === 'w' ? 'b' : 'w']} wins` : 'Stalemate: draw';

  const press = (i) => {
    if (moves.includes(i)) {
      setBoard(makeMove(board, selected, i));
      setTurn(turn === 'w' ? 'b' : 'w');
      setSelected(null);
    } else {
      setSelected(colorOf(board[i]) === turn ? i : null);
    }
  };

  const restart = () => {
    setBoard(startBoard());
    setTurn('w');
    setSelected(null);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.status}>{status}</Text>
      <View style={styles.board}>
        {board.map((p, i) => (
          <Pressable
            key={i}
            onPress={() => press(i)}
            style={[
              styles.square,
              { backgroundColor: (Math.floor(i / 8) + i) % 2 ? '#769656' : '#eeeed2' },
              selected === i && styles.selected,
              moves.includes(i) && styles.target,
            ]}
          >
            <Text style={[styles.piece, colorOf(p) === 'w' ? styles.white : styles.black]}>
              {p ? ICONS[p.toLowerCase()] + '\uFE0E' : ''}
            </Text>
          </Pressable>
        ))}
      </View>
      <Pressable style={styles.button} onPress={restart}>
        <Text style={styles.buttonText}>New game</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#302e2b' },
  status: { color: '#fff', fontSize: 20, fontWeight: 'bold', marginBottom: 14 },
  board: { width: 328, flexDirection: 'row', flexWrap: 'wrap', borderWidth: 4, borderColor: '#4a3b2a' },
  square: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  selected: { backgroundColor: '#f6f669' },
  target: { borderWidth: 4, borderColor: '#e07b39' },
  piece: { fontSize: 30, lineHeight: 36 },
  white: { color: '#fff', textShadowColor: '#000', textShadowRadius: 3 },
  black: { color: '#111' },
  button: { marginTop: 18, backgroundColor: '#5d8a3c', paddingVertical: 12, paddingHorizontal: 28, borderRadius: 8 },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});
