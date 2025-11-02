import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { clientBaseURL, clientEndPoints } from "@api/constants";

export const STATUS = Object.freeze({
  IDLE: "idle",
  ERROR: "error",
  LOADING: "loading",
});
const initialState = {
  isLoggedIn: false,
  token: "",
  FCMToken: null,
  status: STATUS.IDLE,
  userData: {}, // Initialize an empty object to hold user data
};
// Retrieve user data from localStorage if available when the app initializes

export const fetchUserData = createAsyncThunk(
  "userData/fetch",
  async (_, { dispatch }) => {
    try {
      const token = localStorage.getItem("token");
      const response = await clientBaseURL.get(clientEndPoints.getUserProfile, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      console.log("Response Status in login slice", response?.status);
      return response?.data?.data;
    } catch (error) {
      if (error?.response?.status === 401) {
        localStorage.removeItem("token");
        dispatch(userLoggedOut());
      }
    }
  }
);

// const savedUserData = JSON.parse(localStorage.getItem("userData"));
const savedToken = localStorage.getItem("token");

if (savedToken) {
  initialState.isLoggedIn = true;
  initialState.token = savedToken;
}
const loginSlice = createSlice({
  name: "login",
  initialState,
  reducers: {
    userLoggedIn(state, action) {
      state.isLoggedIn = true;
      state.token = action.payload.token;
      state.userData = action.payload.userData;
    },
    userLoggedOut(state) {
      state.isLoggedIn = false;
      state.userData = {}; // Clear user data upon logout
      state.token = ""; // Clear token upon logout
    },
    setReportedAdsData: (state, action) => {
      if (state?.isLoggedIn) {
        state.userData.ReportedAdIds = action.payload;
      }
    },
    setFCMToken: (state, action) => {
      state.FCMToken = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserData.pending, (state) => {
        state.status = STATUS.LOADING;
      })
      .addCase(fetchUserData.fulfilled, (state, action) => {
        state.userData = action.payload;
        state.status = STATUS.IDLE;
      })
      .addCase(fetchUserData.rejected, (state) => {
        state.status = STATUS.ERROR;
      });
  },
});

export const { userLoggedIn, userLoggedOut, setReportedAdsData, setFCMToken } =
  loginSlice.actions;
export const isLogedInState = (state) => state?.login?.isLoggedIn;
export const userDataState = (state) => state?.login?.userData;
export const ReportedAdState = (state) => state?.login?.userData?.ReportedAdIds;
export const profilePicture = (state) => state?.login?.userData;
export const FCMTokenState = (state) => state?.login?.FCMToken;

export default loginSlice.reducer;
