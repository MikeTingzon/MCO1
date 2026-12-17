import React, { useContext } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { AppContext } from './AppContext';

export default function HomeTab() {
  const { name, saving } = useContext(AppContext); // read shared state

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {saving ? 'Saving...' : `Welcome, ${name}!`}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 16 },
  title: { fontSize: 22, fontWeight: 'bold' },
});
