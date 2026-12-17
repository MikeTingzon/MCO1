import React, { useState, useEffect, useRef } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

const SIZE = 15; // 15 x 15 board
const CELL = 20;
const DIRS = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };

// put food on a cell the snake is not using
const newFood = (snake) => {
  const free = [];
  for (let x = 0; x < SIZE; x++)
    for (let y = 0; y < SIZE; y++)
      if (!snake.some(([sx, sy]) => sx === x && sy === y)) free.push([x, y]);
  return free[Math.floor(Math.random() * free.length)];
};

const newGame = () => ({ snake: [[7, 7], [6, 7], [5, 7]], food: [11, 7], dir: 'right', over: false });

export default function App() {
  const [game, setGame] = useState(newGame);
  const nextDir = useRef('right');
  const score = game.snake.length - 3;

  // move the snake every 200 ms
  useEffect(() => {
    if (game.over) return;
    const timer = setInterval(() => {
      setGame((g) => {
        const dir = nextDir.current;
        const x = g.snake[0][0] + DIRS[dir][0];
        const y = g.snake[0][1] + DIRS[dir][1];
        const eats = x === g.food[0] && y === g.food[1];
        const body = eats ? g.snake : g.snake.slice(0, -1);
        const hit =
          x < 0 || y < 0 || x >= SIZE || y >= SIZE ||
          body.some(([bx, by]) => bx === x && by === y);
        if (hit) return { ...g, over: true };
        const snake = [[x, y], ...body];
        const food = eats ? newFood(snake) : g.food;
        return { snake, food, dir, over: !food };
      });
    }, 200);
    return () => clearInterval(timer);
  }, [game.over]);

  // the snake cannot turn straight back into itself
  const turn = (dir) => {
    const [dx, dy] = DIRS[dir];
    const [cx, cy] = DIRS[game.dir];
    if (dx + cx !== 0 || dy + cy !== 0) nextDir.current = dir;
  };

  const restart = () => {
    nextDir.current = 'right';
    setGame(newGame());
  };

  const button = (label, onPress) => (
    <Pressable style={styles.button} onPress={onPress}>
      <Text style={styles.buttonText}>{label}</Text>
    </Pressable>
  );

  const cell = ([x, y], color, key) => (
    <View key={key} style={[styles.cell, { left: x * CELL, top: y * CELL, backgroundColor: color }]} />
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Score: {score}</Text>
      <View style={styles.board}>
        {game.snake.map((part, i) => cell(part, i === 0 ? '#B7F28B' : '#5CC26A', i))}
        {game.food && cell(game.food, '#FF6B5E', 'food')}
      </View>

      {game.over ? (
        <View style={styles.controls}>
          <Text style={styles.title}>Game over</Text>
          {button('Play again', restart)}
        </View>
      ) : (
        <View style={styles.controls}>
          {button('▲', () => turn('up'))}
          <View style={styles.row}>
            {button('◀', () => turn('left'))}
            {button('▼', () => turn('down'))}
            {button('▶', () => turn('right'))}
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#10241C' },
  title: { color: '#FFFFFF', fontSize: 24, fontWeight: 'bold', marginBottom: 12 },
  board: { width: SIZE * CELL, height: SIZE * CELL, backgroundColor: '#1D3B2F' },
  cell: { position: 'absolute', width: CELL - 1, height: CELL - 1, borderRadius: 4 },
  controls: { alignItems: 'center', marginTop: 20 },
  row: { flexDirection: 'row' },
  button: { minWidth: 70, height: 60, margin: 5, paddingHorizontal: 16, borderRadius: 14, backgroundColor: '#2F6B52', alignItems: 'center', justifyContent: 'center' },
  buttonText: { color: '#FFFFFF', fontSize: 22 },
});
