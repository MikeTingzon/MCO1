import React from 'react';
import { View, Text, Pressable, FlatList } from 'react-native';
import recipes from './recipes';
import styles from './styles';

export default function RecipeListScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <FlatList
        data={recipes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          // pass the whole recipe object to the Details screen
          <Pressable style={styles.card} onPress={() => navigation.navigate('Details', { recipe: item })}>
            <Text style={styles.cardTitle}>{item.name}</Text>
            <Text style={styles.text}>{item.time}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}
