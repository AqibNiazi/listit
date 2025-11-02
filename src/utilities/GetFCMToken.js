import { messaging } from "./index";

// import { messaging } from ".";
import { getToken, onMessage, getMessaging } from "firebase/messaging";
// const messaging = getMessaging();

async function requestPermission() {
  // const messaging = getMessaging();
  try {
    const permission = await Notification.requestPermission();
    if (permission === "granted") {
      let token = await getToken(messaging, {
        vapidKey:
          "BCETGQKkEqx6egvQ0sNf03OXiS8YDdyAYrJrYGyxrrkwwDIccHwYBWeC2m4BtCDGK2nXTpTYaMOQDzbbdwl5XOc",
      });
      console.log("tokenFCM", token);
      return token;
    } else if (permission === "denied") {
      return null;
    }
  } catch (error) {
    console.log("FCM error", error);
  }
}

// export const onMessageListener = () =>
//   new Promise((resolve) => {
//     // const messaging = getMessaging();

//     onMessage(messaging, (payload) => {
//       console.log("payload", payload);
//       resolve(payload);
//     });
//   });

export default requestPermission;
