import React, { useEffect } from 'react';
import AppNavigator from './navigation/AppNavigator';
import messaging from '@react-native-firebase/messaging';
import { Alert, Linking, Platform, PermissionsAndroid } from 'react-native';
import app from './firebase/firebaseConfig';
import { setupPushNotification } from './firebase/PushNotification';



const requestExactAlarmPermission = async () => {
  async function checkExactAlarmPermission() {
    if (Platform.OS === "android" && Platform.Version >= 31) {
      try {
        Alert.alert(
          "Permission Required",
          'Please enable "Schedule Exact Alarms" for this app in:\n\nSettings → Apps → YourAppName → Alarms & reminders.',
          [
            { text: "Open Settings", onPress: () => Linking.openSettings() },
            { text: "Cancel", style: "cancel" }
          ]
        );
      } catch (error) {
        console.log("Exact alarm permission check error:", error);
      }
    }
  }
  checkExactAlarmPermission()
};





async function getTakePermission() {
  await requestExactAlarmPermission()
}


export default function App() {
  useEffect(() => {
  

    setupPushNotification()
    getTakePermission()

    const unsubscribe = messaging().onMessage(async remoteMessage => {
      Alert.alert('Task Reminder', remoteMessage.notification.body);
    });
    return unsubscribe;
  }, []);
  return (
    <AppNavigator />
  );
}
