import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'MY_TASKS';

// Read: get the text from storage, then turn it back into an array
export const loadTasks = async () => {
  const json = await AsyncStorage.getItem(KEY);
  return json ? JSON.parse(json) : [];
};

// Write: turn the array into text, then save it
export const saveTasks = async (tasks) => {
  await AsyncStorage.setItem(KEY, JSON.stringify(tasks));
};
