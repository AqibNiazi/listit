import React, { useEffect, useMemo } from "react";
import { notification } from "antd";

const FCMNotificationModal = () => {
  const [api, contextHolder] = notification.useNotification();
  const openNotification = () => {
    api.open({
      message: "Notification Title",
      description:
        "I will never close automatically. This is a purposely very very long description that has many many characters and words.",
      duration: 0,
    });
  };
  useEffect(() => {
    openNotification();
  }, []);
  return <div>{contextHolder}</div>;
};

export default FCMNotificationModal;
