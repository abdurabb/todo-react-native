import PushNotification from 'react-native-push-notification';

export const setupPushNotification = () => {

  PushNotification.configure({
    onNotification: function (notification) {
      console.log('LOCAL NOTIFICATION ==>', notification);
    },
    popInitialNotification: true,
    requestPermissions: true,
  });

  PushNotification.createChannel(
    {
      channelId: "task-reminder-channel",
      channelName: "Task Reminders",
      channelDescription: "Reminder notifications for tasks",
      soundName: "default",
      importance: 4, 
      vibrate: true,
    },
    (created) => console.log(`createChannel returned '${created}'`)
  );
};
