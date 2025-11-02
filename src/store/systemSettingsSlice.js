import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { clientBaseURL, clientEndPoints } from "@api/constants";

export const STATUS = Object.freeze({
  IDLE: "idle",
  ERROR: "error",
  LOADING: "loading",
});

const initialState = {
  systemSettingsData: {},
  genderData: {},
  status: STATUS.IDLE,
};

export const fetchSystemSettings = createAsyncThunk(
  "adsSpecificSummary/fetch",
  async (term) => {
    const response = await clientBaseURL.get(
      `${clientEndPoints?.getSystemSettings}?key=${term}`
    );
    return response?.data?.data;
  }
);
export const fetchGenderData = createAsyncThunk(
  "fetchGender/fetch",
  async (term) => {
    const response = await clientBaseURL.get(
      `${clientEndPoints?.getSystemSettings}?key=${term}`
    );
    return response?.data?.data;
  }
);
const SystemSettings = createSlice({
  name: "systemSettings",
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(fetchSystemSettings.pending, (state) => {
        state.status = STATUS.LOADING;
      })
      .addCase(fetchSystemSettings.fulfilled, (state, action) => {
        state.systemSettingsData = action.payload;
        state.status = STATUS.IDLE;
      })
      .addCase(fetchSystemSettings.rejected, (state) => {
        state.status = STATUS.ERROR;
      })
      .addCase(fetchGenderData.pending, (state) => {
        state.status = STATUS.LOADING;
      })
      .addCase(fetchGenderData.fulfilled, (state, action) => {
        state.genderData = action.payload;
        state.status = STATUS.IDLE;
      })
      .addCase(fetchGenderData.rejected, (state) => {
        state.status = STATUS.ERROR;
      });
  },
});

export default SystemSettings.reducer;
