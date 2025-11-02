import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  reportAdsOpen: false,
  spamAdsOpen: false,
  complainAdsOpen: false,
  shareModelOpen: false,
  modelText: "",
};
const adsModelSlice = createSlice({
  name: "adsModel",
  initialState,
  reducers: {
    openReportAdsModel: (state) => {
      state.reportAdsOpen = true;
    },
    closeReportAdsModel: (state) => {
      state.reportAdsOpen = false;
    },
    openSpamModel: (state) => {
      state.spamAdsOpen = true;
    },
    closeSpamModel: (state) => {
      state.spamAdsOpen = false;
    },
    openShareModel: (state) => {
      state.shareModelOpen = true;
    },
    closeShareModel: (state) => {
      state.shareModelOpen = false;
    },
    openComplainModel: (state) => {
      state.complainAdsOpen = true;
    },
    closeComplainModel: (state) => {
      state.complainAdsOpen = false;
    },
    updateModelText: (state, action) => {
      state.modelText = action.payload;
    },
  },
});
export const {
  openReportAdsModel,
  closeReportAdsModel,
  openSpamModel,
  closeSpamModel,
  openShareModel,
  closeShareModel,
  openComplainModel,
  closeComplainModel,
  updateModelText,
} = adsModelSlice.actions;
export default adsModelSlice.reducer;
