import React, { useState, useEffect, useRef } from 'react';
import { View, Text, Pressable, PanResponder, StyleSheet } from 'react-native';

const W = 300, H = 500, R = 10; // table size and ball radius
const POCKETS = [[0, 0], [W, 0], [0, H / 2], [W, H / 2], [0, H], [W, H]];
const COLORS = ['#fff', '#f2c200', '#1f55c4', '#d32f2f', '#6a2c91', '#ef6c00', '#1b7f3b', '#7b1f1f', '#111'];

const ball = (n, x, y) => ({ n, x, y, vx: 0, vy: 0, potted: false });

const newGame = () => {
  const order = [1, 9, 2, 10, 8, 3, 11, 4, 12, 5, 13, 6, 14, 7, 15];
  const balls = [ball(0, W / 2, 390)];
  let k = 0;
  for (let row = 0; row < 5; row++)
    for (let i = 0; i <= row; i++)
      balls.push(ball(order[k++], W / 2 + (i - row / 2) * 21, 170 - row * 18.5));
  return { balls, moving: false, shots: 0, message: 'Drag back and release to shoot' };
};

// move the balls a small step
const step = (balls) => {
  const active = balls.filter((b) => !b.potted);
  for (const b of active) {
    b.x += b.vx / 2;
    b.y += b.vy / 2;
    if (POCKETS.some(([px, py]) => Math.hypot(b.x - px, b.y - py) < 20)) {
      b.potted = true;
      b.vx = b.vy = 0;
      continue;
    }
    if (b.x < R || b.x > W - R) { b.vx *= -0.9; b.x = Math.min(W - R, Math.max(R, b.x)); }
    if (b.y < R || b.y > H - R) { b.vy *= -0.9; b.y = Math.min(H - R, Math.max(R, b.y)); }
  }
  // ball to ball collisions
  for (let i = 0; i < active.length; i++) {
    for (let j = i + 1; j < active.length; j++) {
      const a = active[i], b = active[j];
      const dist = Math.hypot(b.x - a.x, b.y - a.y);
      if (a.potted || b.potted || dist === 0 || dist >= 2 * R) continue;
      const nx = (b.x - a.x) / dist, ny = (b.y - a.y) / dist;
      const overlap = (2 * R - dist) / 2;
      a.x -= nx * overlap; a.y -= ny * overlap;
      b.x += nx * overlap; b.y += ny * overlap;
      const hit = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny;
      if (hit > 0) {
        a.vx -= hit * nx; a.vy -= hit * ny;
        b.vx += hit * nx; b.vy += hit * ny;
      }
    }
  }
};

// check the rules after all balls stop
const endShot = (game) => {
  const [cue, ...others] = game.balls;
  const eight = others.find((b) => b.n === 8);
  const left = others.filter((b) => !b.potted && b.n !== 8).length;
  game.moving = false;
  if (eight.potted) {
    game.over = true;
    game.message = left === 0 && !cue.potted ? 'You win!' : 'You lose: 8 ball went in too early or with the cue ball';
  } else if (cue.potted) {
    Object.assign(cue, ball(0, W / 2, 390));
    game.shots += 1; // penalty
    game.message = 'Cue ball went in: +1 shot';
  } else {
    game.message = left ? `${left} balls left before the 8` : 'Now pot the 8 ball';
  }
};

export default function App() {
  const game = useRef(newGame());
  const [, setFrame] = useState(0);
  const [aim, setAim] = useState(null);
  const redraw = () => setFrame((f) => f + 1);

  useEffect(() => {
    const timer = setInterval(() => {
      const g = game.current;
      if (!g.moving) return;
      step(g.balls);
      step(g.balls);
      let stopped = true;
      for (const b of g.balls) {
        b.vx *= 0.985; // friction
        b.vy *= 0.985;
        if (Math.hypot(b.vx, b.vy) < 0.1) b.vx = b.vy = 0;
        else stopped = false;
      }
      if (stopped) endShot(g);
      redraw();
    }, 16);
    return () => clearInterval(timer);
  }, []);

  const pan = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderTerminationRequest: () => false,
      onPanResponderMove: (e, s) => setAim({ dx: -s.dx, dy: -s.dy }),
      onPanResponderRelease: (e, s) => {
        setAim(null);
        const g = game.current;
        const length = Math.hypot(s.dx, s.dy);
        if (g.moving || g.over || length < 10) return;
        const power = Math.min(length / 8, 15);
        g.balls[0].vx = (-s.dx / length) * power;
        g.balls[0].vy = (-s.dy / length) * power;
        g.shots += 1;
        g.moving = true;
      },
    })
  ).current;

  const g = game.current;
  const cue = g.balls[0];
  const length = aim ? Math.hypot(aim.dx, aim.dy) : 0;

  const circle = (x, y, r, color, key, extra) => (
    <View key={key} style={[{ position: 'absolute', left: x - r, top: y - r, width: 2 * r, height: 2 * r, borderRadius: r, backgroundColor: color }, extra]} />
  );

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Shots: {g.shots}</Text>
      <View style={styles.rail}>
        <View style={styles.table} {...pan.panHandlers}>
          {POCKETS.map(([x, y], i) => circle(x, y, 16, '#000', 'p' + i))}
          {g.balls.filter((b) => !b.potted).map((b) => (
            <View key={b.n} style={[styles.ball, { left: b.x - R, top: b.y - R }, b.n > 8 ? { backgroundColor: '#fff', borderWidth: 5, borderColor: COLORS[b.n - 8] } : { backgroundColor: COLORS[b.n] }]}>
              {b.n > 0 && <Text style={[styles.number, (b.n === 8 || (b.n < 8 && b.n !== 1)) && { color: '#fff' }]}>{b.n}</Text>}
            </View>
          ))}
          {length > 10 && !g.moving && !g.over &&
            [1, 2, 3, 4, 5, 6].map((i) =>
              circle(cue.x + (aim.dx / length) * i * 22, cue.y + (aim.dy / length) * i * 22, 2, '#fff', 'a' + i)
            )}
        </View>
      </View>
      <Text style={styles.text}>{g.message}</Text>
      <Pressable style={styles.button} onPress={() => { game.current = newGame(); redraw(); }}>
        <Text style={styles.text}>New game</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#1c1f26' },
  rail: { padding: 14, backgroundColor: '#6d3f1f', borderRadius: 14 },
  table: { width: W, height: H, backgroundColor: '#0f7a55', touchAction: 'none', userSelect: 'none' },
  ball: { position: 'absolute', width: 2 * R, height: 2 * R, borderRadius: R, alignItems: 'center', justifyContent: 'center' },
  number: { position: 'absolute', fontSize: 8, fontWeight: 'bold', color: '#000' },
  text: { color: '#fff', fontSize: 16, marginVertical: 8, textAlign: 'center' },
  button: { backgroundColor: '#2f6fd0', borderRadius: 8, paddingHorizontal: 24 },
});
