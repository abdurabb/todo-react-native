import React, { useState, useEffect } from 'react';
import { View, TextInput, Button, StyleSheet, Alert, Text } from 'react-native';
import { getTasks, saveTasks } from '../storage/taskStorage';
import uuid from 'react-native-uuid';
import DateTimePicker from '@react-native-community/datetimepicker';
import firestore from '@react-native-firebase/firestore';
import { requestAndGetFCMToken } from '../firebase/getDeviceToken';



export default function AddEditTaskScreen({ route, navigation }) {
  const editingTask = route.params?.task;
  const [title, setTitle] = useState(editingTask ? editingTask.title : '');
  const [dueDate, setDueDate] = useState(
    editingTask ? new Date(editingTask.dueDate) : new Date()
  );
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);

  const onChangeDate = (event, selectedDate) => {
    setShowDatePicker(false);
    if (selectedDate) {
      const currentDate = new Date(selectedDate);
      // Set the date part but keep time from existing dueDate
      const updatedDate = new Date(dueDate);
      updatedDate.setFullYear(currentDate.getFullYear());
      updatedDate.setMonth(currentDate.getMonth());
      updatedDate.setDate(currentDate.getDate());
      setDueDate(updatedDate);

      if (Platform.OS === 'android') {
        setShowTimePicker(true);
      }
    }
  };

  const onChangeTime = (event, selectedTime) => {
    setShowTimePicker(false);
    if (selectedTime) {
      const updatedDate = new Date(dueDate);
      updatedDate.setHours(selectedTime.getHours());
      updatedDate.setMinutes(selectedTime.getMinutes());
      updatedDate.setSeconds(0);
      updatedDate.setMilliseconds(0);
      setDueDate(updatedDate);
    }
  };

  const saveTask = async () => {
    try {
      if (!title.trim()) {
        Alert.alert('Error', 'Task title cannot be empty.');
        return;
      }

      const tasks = await getTasks();
      let updatedTasks;
      const deviceToken = await requestAndGetFCMToken();
      let taskData;

      const endDate = new Date(dueDate);
      let localDate = endDate.toISOString()
      localDate = new Date(localDate)
      localDate.setHours(dueDate.getHours(), dueDate.getMinutes(), dueDate.getSeconds(), dueDate.getMilliseconds());

      if (editingTask) {
        updatedTasks = tasks.map((t) =>
          t.id === editingTask.id ? { ...t, title, dueDate: localDate, deviceToken } : t
        );

        taskData = {
          id: editingTask.id,
          title, dueDate: localDate, deviceToken, completed: false,
        }
      } else {

        if (localDate <= new Date) {
          Alert.alert("Invalid Date", "You cannot add a task to a past date.");
          return
        }

        const newTask = {
          id: uuid.v4(),
          title,
          dueDate: localDate,
          deviceToken,
          completed: false,
        };
        updatedTasks = [...tasks, newTask];

        taskData = newTask
      }
      if (!deviceToken) {
        Alert.alert('Fcm Token Not Fount');
      }
      await firestore()
        .collection('scheduledTasks')
        .doc(taskData.taskId) 
        .set({
          title: taskData.title,
          dueDate: new Date(localDate).toISOString(),
          // new Date(localDate).toISOString(),
          fcmToken: deviceToken,
        })
        .then(() => console.log('Firestore add successful'))
        .catch((err) => console.log('Firestore add failed', err));



      if (localDate instanceof Date && !isNaN(localDate.getTime())) {
        // const token = await getToken()
        // const message = {
        //   token: token,
        //   notification: { title: "Task Reminder", body: `${taskData?.title} - ${taskData?.dueDate} ` },
        //   android: { channelId: "task-reminder-channel" },
        // };

      } else {
        Alert.alert('Invalid time')
        return
      }

      await saveTasks(updatedTasks);
      Alert.alert('Task Added Successfully')
      navigation.goBack();
    } catch (error) {
      console.log(error)
      console.log(error?.message)
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        value={title}
        onChangeText={setTitle}
        placeholder="Task title"
        style={styles.input}
      />

      <Text style={styles.dateLabel}>Due Date: {dueDate.toLocaleString()}</Text>
      <Button title="Pick Date & Time" onPress={() => setShowDatePicker(true)} />

      {showDatePicker && (
        <DateTimePicker
          value={dueDate}
          mode="date"
          display={Platform.OS === 'ios' ? 'inline' : 'default'}
          onChange={onChangeDate}
        />
      )}

      {showTimePicker && (
        <DateTimePicker
          value={dueDate}
          mode="time"
          is24Hour={true}
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={onChangeTime}
        />
      )}


      <Button title="Save Task" onPress={saveTask} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    padding: 10,
    marginBottom: 20,
  },
  dateLabel: {
    fontSize: 14,
    marginBottom: 10,
    color: 'gray',
  },
});
