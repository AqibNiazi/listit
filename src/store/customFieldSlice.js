import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { adminBaseURL, adminEndPoints } from "@api/constants";
export const STATUS = Object.freeze({
  IDLE: "idle",
  ERROR: "error",
  LOADING: "loading",
});
const initialState = {
  customFieldsData: [],
  attributeList: [],
  dependent: [],
  status: STATUS.IDLE,
};
const customFieldsSlice = createSlice({
  name: "customFields",
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(fetchCustomFields.pending, (state, action) => {
        state.status = STATUS.LOADING;
      })
      .addCase(fetchCustomFields.fulfilled, (state, action) => {
        state.dependent = action.payload.dependant_controls;
        state.customFieldsData = action.payload?.data;
        state.attributeList = action.payload?.data?.map(
          (items) => items?.Attributes
        );
        state.status = STATUS.IDLE;
      })
      .addCase(fetchCustomFields.rejected, (state, action) => {
        state.status = STATUS.ERROR;
      });
  },
});
export default customFieldsSlice.reducer;

//////////////////////Redux createAsyncThunk ////////////////

export const fetchCustomFields = createAsyncThunk(
  "customFields/fetch",
  async (categoryId) => {
    const response = await adminBaseURL.get(
      `${adminEndPoints.customFields}?categoryId=${categoryId}`
    );
    return response?.data;
  }
);
