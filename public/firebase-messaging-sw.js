// Scripts for firebase and firebase messaging
importScripts("https://www.gstatic.com/firebasejs/8.2.0/firebase-app.js");
importScripts("https://www.gstatic.com/firebasejs/8.2.0/firebase-messaging.js");

// Initialize the Firebase app in the service worker
// "Default" Firebase configuration (prevents errors)
const firebaseConfig = {
  apiKey: "AIzaSyBDF3qE-ZZA-3BgiuCQ2FjdnxspKfE_TlI",
  authDomain: "listit-406411.firebaseapp.com",
  projectId: "listit-406411",
  storageBucket: "listit-406411.appspot.com",
  messagingSenderId: "996099906631",
  appId: "1:996099906631:web:44fb5368ce3ed6a23d6562",
  measurementId: "G-4ZJKH5Y9E7",
};

firebase.initializeApp(firebaseConfig);

// Retrieve firebase messaging
const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});
