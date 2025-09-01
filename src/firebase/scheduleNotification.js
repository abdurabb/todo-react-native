import firestore from '@react-native-firebase/firestore';
import messaging from '@react-native-firebase/messaging';

export const scheduleTask = async (taskId, title, dueDate) => {
  try {
    const fcmToken = await messaging().getToken();

    await firestore()
      .collection('scheduledTasks')
      .doc(taskId)
      .set({
        title: title,
        dueDate: new Date(dueDate).toISOString(), 
        fcmToken: fcmToken,
      });

    console.log('Task scheduled in Firestore');
  } catch (err) {
    console.error('Error scheduling task:', err);
  }
};
