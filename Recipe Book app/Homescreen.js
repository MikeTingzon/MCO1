import React from 'react';
import { View, Text, Pressable } from 'react-native';
import styles from './styles';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Recipe Book</Text>
      <Text style={styles.text}>Simple Filipino recipes.</Text>
      <Pressable style={styles.button} onPress={() => navigation.navigate('Recipes')}>
        <Text style={styles.buttonText}>View recipes</Text>
      </Pressable>
    </View>
  );
}
