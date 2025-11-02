import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { clientBaseURL, clientEndPoints } from "@api/constants";
import DisplayAlert from "../admin/utilities/Generaic functions/DisplayAlert";

export const STATUS = Object.freeze({
  IDLE: "idle",
  ERROR: "error",
  LOADING: "loading",
});

const initialState = {
  showData: [],
  adsDataList: {},
  adsSummary: null,
  status: STATUS.IDLE,
  bodyDataForSummary: { data: {} },
  carListingModel: [],
};

// Create an async thunk for fetching category
export const fetchAdsData = createAsyncThunk("adsData/fetch", async (data) => {
  try {
    let cityQuery = "";
    if (data && data?.query && data?.query !== "All Cities") {
      cityQuery = data?.query;
    }
    const token = localStorage.getItem("token");
    const response = await clientBaseURL.get(
      `${clientEndPoints.homeScreen}?city=${cityQuery}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response?.data?.data;
  } catch (error) {
    console.log("Error", error);
  }
});

// Create an async thunk for fetching category
export const fetchAdsSummary = createAsyncThunk(
  "adsSummary/fetch",
  async (filter, thunkAPI) => {
    console.log("filter", filter);
    let body = thunkAPI.getState().adsData?.bodyDataForSummary;
    try {
      const response = await clientBaseURL.post(
        clientEndPoints.getAllSummary +
          `?page=${filter?.page}&limit=${filter?.limit}&sort_by=${filter?.sort_by}&sort_direction=${filter?.sort_direction}`,
        body
      );
      return response?.data;
    } catch (error) {
      DisplayAlert("", error);
      throw error; // Rethrow the error to be caught by the rejected case
    }
  }
);

const AdsDataSlice = createSlice({
  name: "adsData",
  initialState,
  reducers: {
    setBodyDataForSummaryReducer: (state, action) => {
      let { key, value } = action.payload;
      if (!state.bodyDataForSummary) {
        state.bodyDataForSummary = {};
      }
      if (key === "Category" && value === "All") {
        value = "";
      }
      state.bodyDataForSummary.data = {
        ...state.bodyDataForSummary.data,
        [key]: value,
      };
    },
    setShowData: (state, action) => {
      state.showData = action.payload;
    },
    appendShowData: (state, action) => {
      // Append new data to showData
      state.showData.push(...action.payload);
    },
    setAdvanceFiltersinBodyData: (state, action) => {
      state.bodyDataForSummary.data = {
        ...state.bodyDataForSummary.data,
        ...action.payload,
      };
    },
    unSetBodyDataForSummaryReducer: (state, action) => {
      if (!state.bodyDataForSummary) {
        state.bodyDataForSummary = {};
      }
      state.bodyDataForSummary.data = {};
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAdsData.pending, (state) => {
        state.status = STATUS.LOADING;
      })
      .addCase(fetchAdsData.fulfilled, (state, action) => {
        state.adsDataList = action.payload;
        state.status = STATUS.IDLE;
      })
      .addCase(fetchAdsData.rejected, (state) => {
        state.status = STATUS.ERROR;
      })
      .addCase(fetchAdsSummary.pending, (state) => {
        state.status = STATUS.LOADING;
      })
      .addCase(fetchAdsSummary.fulfilled, (state, action) => {
        state.adsSummary = action.payload.data[0];
        state.carListingModel = action.payload?.model_counts;
        state.status = STATUS.IDLE;
      })
      .addCase(fetchAdsSummary.rejected, (state) => {
        state.status = STATUS.ERROR;
      });
  },
});

export const {
  setShowData,
  appendShowData,
  setBodyDataForSummaryReducer,
  unSetBodyDataForSummaryReducer,
  setAdvanceFiltersinBodyData,
} = AdsDataSlice.actions;

export const summaryLoadingState = (state) => state.adsData?.status;
export const CarListingModelsState = (state) => state.adsData?.carListingModel;
export const bodyDataForSummaryState = (state) =>
  state.adsData?.bodyDataForSummary;

export default AdsDataSlice.reducer;
