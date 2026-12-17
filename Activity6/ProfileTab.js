import React, { useContext, useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { AppContext } from './AppContext';

export default function ProfileTab() {
  const { name, saving, error, updateName } = useContext(AppContext);
  const [input, setInput] = useState(''); // local state for the text box only

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Current name: {name}</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter your name"
        value={input}
        onChangeText={setInput}
      />

      <Button
        title={saving ? 'Saving...' : 'Save'}
        onPress={() => updateName(input)} // update shared state
        disabled={saving}
      />

      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24 },
  label: { fontSize: 18, marginBottom: 12 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 6, padding: 10, marginBottom: 12 },
  error: { color: 'red', marginTop: 10 },
});
