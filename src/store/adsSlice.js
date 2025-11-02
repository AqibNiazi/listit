import { createSlice } from "@reduxjs/toolkit";
export const STATUS = Object.freeze({
  IDLE: "idle",
  ERROR: "error",
  LOADING: "loading",
});

const initialState = {
  vinData: {},
  editAdsData: {},
  adsSummary: [],
  adsDetails: [],
  adsLocation: null,
  status: STATUS.IDLE,
};

const adsSlice = createSlice({
  name: "ads",
  initialState,
  reducers: {
    setVinData(state, action) {
      state.vinData = action.payload;
    },
    setEditAdsData(state, action) {
      state.editAdsData = action.payload;
    },
    setStatus: (state, action) => {
      state.status = action.payload;
    },
    setAdsSummary(state, action) {
      state.adsSummary = action.payload;
    },
    setAdsDetails(state, action) {
      state.adsDetails = action.payload;
    },
    setAdLocation(state, action) {
      state.adsLocation = action.payload;
    },
  },
});

export const {
  setVinData,
  setEditAdsData,
  setStatus,
  setAdsSummary,
  setAdsDetails,
  setAdLocation,
} = adsSlice.actions;

export const GetAdsLocationState = (state) => state.ads.adsLocation;
export default adsSlice.reducer;
