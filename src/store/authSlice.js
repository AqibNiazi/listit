import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  email: "",
  number: "",
  shareLink: "",
};
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setEmail(state, action) {
      state.email = action.payload;
    },
    setNumber(state, action) {
      state.number = action.payload;
    },
    setShareLink(state, action) {
      state.shareLink = action.payload;
    },
  },
});

export const { setEmail, setNumber, setShareLink } = authSlice.actions;
export default authSlice.reducer;
