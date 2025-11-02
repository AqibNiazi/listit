import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  loading: false,
  reportedAdTrack: [],
};
const ReportAdSlice = createSlice({
  name: "reportAd",
  initialState,
  reducers: {
    setReportAdDataReducer: (state, action) => {
      state.data = action.payload;
    },
  },
});

export const { setReportAdDataReducer } = ReportAdSlice.actions;
export const reportAdState = (state) => state.reportAdSlice.reportedAdTrack;
export const reportAdLoader = (state) => state.reportAdSlice.loading;

export default ReportAdSlice.reducer;
