import messaging from '@react-native-firebase/messaging';
import { Alert } from 'react-native';

export async function requestAndGetFCMToken () {
  const authStatus = await messaging().requestPermission();
  const enabled =
    authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
    authStatus === messaging.AuthorizationStatus.PROVISIONAL;

  if (!enabled) {
    Alert.alert('Notification permission not granted');
    return null;
  }

  const token = await messaging().getToken();
  return token;
};
