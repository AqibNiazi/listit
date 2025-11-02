import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { adminBaseURL, adminEndPoints } from "@api/constants";
export const STATUS = Object.freeze({
  IDLE: "idle",
  ERROR: "error",
  LOADING: "loading",
});
const initialState = {
  editData: null,
  customFieldsData: [],
  attributeList: [],
  dependent: [],
  status: STATUS.IDLE,
};
const Slice = createSlice({
  name: "editFields",
  initialState,
  reducers: {
    setEditdata: (state, action) => {
      state.editData = action.payload;
    },
  },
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
export default Slice.reducer;
export const { setEditdata } = Slice.actions;
export const GetSelectedAdState = (state) =>
  state.selectedAdCategorySlice.SelectedAd;
export const editDatastate = (state) => state.EditDataSlice.editData;
//////////////////////Redux createAsyncThunk ////////////////

export const fetchCustomFields = createAsyncThunk(
  "editFields/fetch",
  async (categoryId) => {
    const response = await adminBaseURL.get(
      `${adminEndPoints.customFields}?categoryId=${categoryId}`
    );
    return response?.data;
  }
);
