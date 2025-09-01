/**
 * Import function triggers from their respective submodules:
 *
 * const {onCall} = require("firebase-functions/v2/https");
 * const {onDocumentWritten} = require("firebase-functions/v2/firestore");
 *
 * See a full list of supported triggers at https://firebase.google.com/docs/functions
 */

const { setGlobalOptions } = require("firebase-functions");
const { onRequest } = require("firebase-functions/https");
const logger = require("firebase-functions/logger");

// For cost control, you can set the maximum number of containers that can be
// running at the same time. This helps mitigate the impact of unexpected
// traffic spikes by instead downgrading performance. This limit is a
// per-function limit. You can override the limit for each function using the
// `maxInstances` option in the function's options, e.g.
// `onRequest({ maxInstances: 5 }, (req, res) => { ... })`.
// NOTE: setGlobalOptions does not apply to functions using the v1 API. V1
// functions should each use functions.runWith({ maxInstances: 10 }) instead.
// In the v1 API, each function can only serve one request per container, so
// this will be the maximum concurrent request count.
setGlobalOptions({ maxInstances: 10 });

// Create and deploy your first functions
// https://firebase.google.com/docs/functions/get-started

// exports.helloWorld = onRequest((request, response) => {
//   logger.info("Hello logs!", {structuredData: true});
//   response.send("Hello from Firebase!");
// });




const functions = require('firebase-functions');
const admin = require('firebase-admin');
admin.initializeApp();

exports.sendScheduledNotifications = functions.pubsub
  .schedule('every 1 minutes')
  .onRun(async (context) => {
    const db = admin.firestore();
    const now = new Date();
    const oneMinuteAgo = new Date(now.getTime() - 60 * 1000);

    console.log('from index')
    console.log(oneMinuteAgo.toISOString())
    console.log(now)

    const snapshot = await db.collection('scheduledTasks')
      .where('dueDate', '>=', oneMinuteAgo.toISOString())
      .where('dueDate', '<=', now.toISOString())
      .get();

    if (snapshot.empty) {
      console.log('No tasks due right now.');
      return null;
    }

    const promises = [];

    snapshot.forEach(doc => {
      const data = doc.data();

      const message = {
        token: data.fcmToken,
        notification: {
          title: 'Task Reminder',
          body: `${data.title} is due now!`,
        },
        android: {
          notification: {
            channelId: 'task-reminder-channel',
          },
        },
      };

      // Send notification
      promises.push(admin.messaging().send(message));

      // Delete the task so it doesn't resend
      promises.push(db.collection('scheduledTasks').doc(doc.id).delete());
    });

    await Promise.all(promises);
    console.log(`Sent ${promises.length / 2} notifications`);
    return null;
  });
