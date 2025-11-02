import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { clientBaseURL, clientEndPoints } from "@api/constants";
import DisplayAlert from "../admin/utilities/Generaic functions/DisplayAlert";

export const fetchMyAdsDataAll = createAsyncThunk(
  "myadsdata/fetch",
  async (id) => {
    try {
      const token = localStorage.getItem("token");

      const response = await clientBaseURL.get(
        `${clientEndPoints.myAllAds}/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return response?.data;
    } catch (error) {
      DisplayAlert("", error);
      throw error; // Rethrow the error to be caught by the rejected case
    }
  }
);

const initialState = {
  loading: false,
  data: [],
  selectedAdType: "All",
};
const MyAdsDataSlice = createSlice({
  name: "myadsData",
  initialState,
  reducers: {
    setSelectedType: (state, action) => {
      state.selectedAdType = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMyAdsDataAll.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchMyAdsDataAll.fulfilled, (state, action) => {
        state.data = action.payload;
        state.loading = false;
      })
      .addCase(fetchMyAdsDataAll.rejected, (state) => {
        state.data = [];
        state.loading = false;
      });
  },
});

export const { setSelectedType } = MyAdsDataSlice.actions;
export const GetMyAdsDataState = (state) =>
  state.myAdsDataSlice.data?.data?.ads;
export const GetMyAdsDataLoading = (state) => state.myAdsDataSlice.loading;
export const GetMyAdsCountsState = (state) =>
  state.myAdsDataSlice.data?.data?.counts;

export const selectedAdTypeState = (state) =>
  state.myAdsDataSlice.selectedAdType;

export default MyAdsDataSlice.reducer;
