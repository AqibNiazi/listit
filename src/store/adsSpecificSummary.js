import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { clientBaseURL, clientEndPoints } from "@api/constants";

export const STATUS = Object.freeze({
  IDLE: "idle",
  ERROR: "error",
  LOADING: "loading",
});

const initialState = {
  adsSummaryData: [],
  status: STATUS.IDLE,
};

export const fetchSpecificSummary = createAsyncThunk(
  "adsSpecificSummary/fetch",
  async (adsId) => {
    const response = await clientBaseURL.get(
      `${clientEndPoints?.adsSummary}/${adsId}`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );
    return response?.data;
  }
);
const AdsSpecificSummary = createSlice({
  name: "adsSpecificSummary",
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(fetchSpecificSummary.pending, (state) => {
        state.status = STATUS.LOADING;
      })
      .addCase(fetchSpecificSummary.fulfilled, (state, action) => {
        state.adsSummaryData = action.payload;
        state.status = STATUS.IDLE;
      })
      .addCase(fetchSpecificSummary.rejected, (state) => {
        state.status = STATUS.ERROR;
      });
  },
});

export default AdsSpecificSummary.reducer;
