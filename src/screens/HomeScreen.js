import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Button, TouchableOpacity, StyleSheet, Alert, Pressable } from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import { getTasks, saveTasks } from '../storage/taskStorage';

export default function HomeScreen({ navigation }) {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');
  const filters = ["all", "pending", "completed"];
  const isFocused = useIsFocused();

  useEffect(() => {
    loadTasks();
  }, [isFocused]);

  const loadTasks = async () => {
    const storedTasks = await getTasks();
    setTasks(storedTasks);
  };

  const deleteTask = (id) => {
    Alert.alert('Delete Task', 'Are you sure?', [
      { text: 'Cancel' },
      {
        text: 'Delete',
        onPress: async () => {
          const updatedTasks = tasks.filter((t) => t.id !== id);
          setTasks(updatedTasks);
          await saveTasks(updatedTasks);
        },
      },
    ]);
  };

  const toggleComplete = async (id) => {
    const updatedTasks = tasks.map((t) =>
      t.id === id ? { ...t, completed: !t.completed } : t
    );
    setTasks(updatedTasks);
    await saveTasks(updatedTasks);
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'completed') return task.completed;
    if (filter === 'pending') return !task.completed;
    return true;
  });

  return (
    <View style={styles.container}>
      <View style={styles.filterRow}>
        {filters.map((item) => (
          <Pressable
            key={item}
            onPress={() => setFilter(item)}
            style={[
              styles.filterButton,
              filter === item && styles.filterButtonActive,
            ]}
          >
            <Text
              style={[
                styles.filterText,
                filter === item && styles.filterTextActive,
              ]}
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </Text>
          </Pressable>
        ))}
      </View>

      {
        filteredTasks?.length > 0 ? (
          <FlatList
            data={filteredTasks}
            keyExtractor={(item) => item.id.toString()} // ensure it's a string
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.taskItem}
                onPress={() => navigation.navigate('AddEditTask', { task: item })}
              >
                <Text style={[styles.taskText, item.completed && styles.completed]}>
                  {item.title}
                </Text>
                <View style={styles.buttons}>
                  <Button title="✓" onPress={() => toggleComplete(item.id)} />
                  <Button title="🗑️" onPress={() => deleteTask(item.id)} />
                </View>
              </TouchableOpacity>
            )}
          />
        ) : (
          <View style={styles.noTaskContainer}>
            <Text style={styles.noTask}>No Task Found</Text>
          </View>
        )
      }



      <Button title="Add Task" onPress={() => navigation.navigate('AddEditTask')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  taskItem: {
    padding: 15,
    marginVertical: 8,
    backgroundColor: '#f9f9f9',
    borderRadius: 5,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  taskText: { fontSize: 16 },
  completed: { textDecorationLine: 'line-through', color: 'gray' },
  buttons: { flexDirection: 'row', gap: 10 },
  filterRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 10,
  },
  filterButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 6,
    backgroundColor: "#f1f1f1",
  },
  filterButtonActive: {
    backgroundColor: "#007BFF",
  },
  filterText: {
    fontSize: 16,
    color: "#333",
  },
  filterTextActive: {
    color: "#fff",
    fontWeight: "bold",
  },
  noTaskContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20,
  },
  noTask: {
    fontSize: 16,
    color: "gray",
  },
});
