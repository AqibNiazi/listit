import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { clientBaseURL, clientEndPoints } from "@api/constants";

export const STATUS = Object.freeze({
  IDLE: "idle",
  ERROR: "error",
  LOADING: "loading",
});

const initialState = {
  StaticContentData: [],
  status: STATUS.IDLE,
};

export const fetchStaticContent = createAsyncThunk(
  "webStaticContent/fetch",
  async (type) => {
    const response = await clientBaseURL.get(
      `${clientEndPoints?.staticContent}?type=${type}`
    );
    return response?.data?.data;
  }
);
const StaticContent = createSlice({
  name: "staticContent",
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(fetchStaticContent.pending, (state) => {
        state.status = STATUS.LOADING;
      })
      .addCase(fetchStaticContent.fulfilled, (state, action) => {
        state.StaticContentData = action.payload;
        state.status = STATUS.IDLE;
      })
      .addCase(fetchStaticContent.rejected, (state) => {
        state.status = STATUS.ERROR;
      });
  },
});

export default StaticContent.reducer;
