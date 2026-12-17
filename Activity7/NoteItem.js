import React from 'react';
import { View, Text, Pressable } from 'react-native';
import styles from './styles';

export default function NoteItem({ task, onEdit, onDelete }) {
  return (
    <View style={styles.item}>
      <Text style={styles.itemText}>{task.text}</Text>
      <Pressable onPress={() => onEdit(task)}>
        <Text style={styles.edit}>Edit</Text>
      </Pressable>
      <Pressable onPress={() => onDelete(task.id)}>
        <Text style={styles.delete}>Delete</Text>
      </Pressable>
    </View>
  );
}
