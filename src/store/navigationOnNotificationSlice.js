import { createSlice } from "@reduxjs/toolkit";
const navigationNotificationSlice = createSlice({
  name: "navigationNotification",
  initialState: {
    chatToId: null,
    chatRefId: null,
  },

  reducers: {
    chatNotificationNavigationAction(state, action) {
      state.chatToId = action?.payload?.toId;
      state.chatRefId = action?.payload?.refId;
    },
    unsetChatIds: (state, action) => {
      state.chatToId = null;
      state.chatRefId = null;
    },
  },
});
export const { chatNotificationNavigationAction, unsetChatIds } =
  navigationNotificationSlice.actions;
export default navigationNotificationSlice.reducer;
