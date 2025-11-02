import { initializeApp } from "firebase/app";
import { getMessaging, onMessage } from "firebase/messaging";
import { getAuth, FacebookAuthProvider } from "firebase/auth";
import { notification } from "antd";

const firebaseConfig = {
  apiKey: "AIzaSyBDF3qE-ZZA-3BgiuCQ2FjdnxspKfE_TlI",
  authDomain: "listit-406411.firebaseapp.com",
  projectId: "listit-406411",
  storageBucket: "listit-406411.appspot.com",
  messagingSenderId: "996099906631",
  appId: "1:996099906631:web:44fb5368ce3ed6a23d6562",
  measurementId: "G-4ZJKH5Y9E7",
};

// Initialize Firebase

const app = initializeApp(firebaseConfig);
const messaging = getMessaging(app);
const provider = new FacebookAuthProvider();
const auth = getAuth(app);

export { auth, provider, messaging };
