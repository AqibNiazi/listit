import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { clientBaseURL, clientEndPoints } from "@api/constants";

export const STATUS = Object.freeze({
  IDLE: "idle",
  ERROR: "error",
  LOADING: "loading",
});

const initialState = {
  userInfo: {},
  userAdsList: [],
  status: STATUS.IDLE,
};

export const fetchUserSpecificAds = createAsyncThunk(
  "userSpecificAds/fetch",
  async (userId) => {
    const response = await clientBaseURL.get(
      `${clientEndPoints?.getUserAds}/${userId}`
    );
    return response?.data;
  }
);
const userSpecificAds = createSlice({
  name: "userSpecificAds",
  initialState,
  reducers: {
    setUserInformation(state, action) {
      state.userInfo = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserSpecificAds.pending, (state) => {
        state.status = STATUS.LOADING;
      })
      .addCase(fetchUserSpecificAds.fulfilled, (state, action) => {
        state.userAdsList = action.payload;
        state.status = STATUS.IDLE;
      })
      .addCase(fetchUserSpecificAds.rejected, (state) => {
        state.status = STATUS.ERROR;
      });
  },
});
export const { setUserInformation } = userSpecificAds.actions;
export default userSpecificAds.reducer;
