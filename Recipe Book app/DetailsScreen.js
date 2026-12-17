import React from 'react';
import { View, Text, Pressable } from 'react-native';
import styles from './styles';

export default function DetailsScreen({ navigation, route }) {
  const { recipe } = route.params; // data from the list screen

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{recipe.name}</Text>
      <Text style={styles.text}>Cooking time: {recipe.time}</Text>
      <Text style={styles.text}>{recipe.description}</Text>
      <Pressable style={styles.button} onPress={() => navigation.goBack()}>
        <Text style={styles.buttonText}>Go back</Text>
      </Pressable>
    </View>
  );
}
