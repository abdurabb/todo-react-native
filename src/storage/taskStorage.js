import AsyncStorage from '@react-native-async-storage/async-storage';

const TASKS_KEY = 'TASKS';

export const getTasks = async () => {
  const json = await AsyncStorage.getItem(TASKS_KEY);
  return json ? JSON.parse(json) : [];
};

export const saveTasks = async (tasks) => {
  await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
  return
};
