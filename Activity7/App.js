import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Pressable, FlatList, Alert } from 'react-native';
import { loadTasks, saveTasks } from './StorageService';
import NoteItem from './NoteItem';
import styles from './styles';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState('');
  const [editId, setEditId] = useState(null);
  const [ready, setReady] = useState(false);

  // Read: load saved tasks when the app first opens
  useEffect(() => {
    loadTasks()
      .then((saved) => {
        setTasks(saved);
        setReady(true);
      })
      .catch(() => Alert.alert('Error', 'Could not load your tasks. Restart the app.'));
  }, []);

  // Save to storage first, then update the screen
  const update = async (newTasks) => {
    try {
      await saveTasks(newTasks);
      setTasks(newTasks);
      return true;
    } catch (error) {
      Alert.alert('Error', 'Could not save your changes.');
      return false;
    }
  };

  // Create or Update
  const handleSave = async () => {
    const value = text.trim();
    if (!value) return Alert.alert('Empty task', 'Type a task first.');

    const newTasks = editId
      ? tasks.map((t) => (t.id === editId ? { ...t, text: value } : t))
      : [{ id: Date.now().toString(), text: value }, ...tasks];

    if (await update(newTasks)) {
      setText('');
      setEditId(null);
    }
  };

  const handleEdit = (task) => {
    setText(task.text);
    setEditId(task.id);
  };

  // Delete
  const handleDelete = async (id) => {
    const removed = await update(tasks.filter((t) => t.id !== id));
    if (removed && id === editId) {
      setText('');
      setEditId(null);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My To-Do List</Text>

      <TextInput
        style={styles.input}
        placeholder="Type a task"
        value={text}
        onChangeText={setText}
      />

      <Pressable style={styles.button} onPress={handleSave} disabled={!ready}>
        <Text style={styles.buttonText}>{editId ? 'Update task' : 'Add task'}</Text>
      </Pressable>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <NoteItem task={item} onEdit={handleEdit} onDelete={handleDelete} />
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>{ready ? 'No tasks yet. Add one above.' : 'Loading...'}</Text>
        }
      />
    </View>
  );
          }
