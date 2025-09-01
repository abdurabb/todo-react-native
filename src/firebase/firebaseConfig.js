// import firebase from '@react-native-firebase/app';

// // const firebaseConfig = {
// //   apiKey: "AIzaSyArgn-3-geZNvW2rofTCEqYviSCaHP_1dM",
// //   authDomain: "world-11d7c.firebaseapp.com",
// //   projectId: "world-11d7c",
// //   storageBucket: "world-11d7c",
// //   messagingSenderId: "65094443672",
// //   appId: "1:65094443672:web:22ad0608a3817a7938e6ed",
// //   measurementId: "G-JGFSM8LS6S"
// // };
// console.log('Available apps:', firebase.apps.map(app => app.name));
// export default firebase;



// firebase/firebaseConfig.js

import { initializeApp, getApps, getApp } from '@react-native-firebase/app';

const firebaseConfig = {
  apiKey: "AIzaSyArgn-3-geZNvW2rofTCEqYviSCaHP_1dM",
  authDomain: "world-11d7c.firebaseapp.com",
  projectId: "world-11d7c",
  storageBucket: "world-11d7c",
  messagingSenderId: "65094443672",
  appId: "1:65094443672:web:22ad0608a3817a7938e6ed",
  measurementId: "G-JGFSM8LS6S"
};

let app;

if (!getApps().length) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApp();
}

export default app;

