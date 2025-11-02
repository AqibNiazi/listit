import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { GetAds } from "../../../utilities/Generaic functions/apis/AdsApis";

const initialState = {
  loading: false,
  data: [],
};

export const FetchAllAds = createAsyncThunk(
  "displayAdsSlice/ads",
  async (categoryName) => {
    const response = await GetAds(categoryName);
    return response;
  }
);
export const Slice = createSlice({
  name: "displayAdsSlice",
  initialState,
  reducers: {
    // setOptionsToAdd: (state, action) => {
    //   return (state = action.payload);
    // },
  },
  extraReducers: (builder) => {
    builder.addCase(FetchAllAds.fulfilled, (state, action) => {
      state.loading = false;
      state.data = action.payload;
    });
    builder.addCase(FetchAllAds.pending, (state, action) => {
      state.loading = true;
    });
    builder.addCase(FetchAllAds.rejected, (state, action) => {
      state.loading = false;
      state.data = [];
    });
  },
});

// export const {} = Slice.actions;

export const GetAdsLoadingState = (state) => state.dispalyAdSlice.loading;
export const GetAdsState = (state) => state.dispalyAdSlice.data;

export default Slice.reducer;
