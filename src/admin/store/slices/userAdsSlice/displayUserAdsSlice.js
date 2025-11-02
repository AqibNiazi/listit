import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { GetAds } from "../../../utilities/Generaic functions/apis/AdsApis";
import { GetUserAds } from "../../../utilities/Generaic functions/apis/userAds";

const initialState = {
  loading: false,
  data: [],
};

export const FetchAllUserAds = createAsyncThunk(
  "displayAdsSlice/ads",
  async (data) => {
    const response = await GetUserAds(data?.categoryName, data?.id);
    return response;
  }
);
export const Slice = createSlice({
  name: "displayuserAdsSlice",
  initialState,
  reducers: {
    // setOptionsToAdd: (state, action) => {
    //   return (state = action.payload);
    // },
  },
  extraReducers: (builder) => {
    builder.addCase(FetchAllUserAds.fulfilled, (state, action) => {
      state.loading = false;
      state.data = action.payload;
    });
    builder.addCase(FetchAllUserAds.pending, (state, action) => {
      state.loading = true;
    });
    builder.addCase(FetchAllUserAds.rejected, (state, action) => {
      state.loading = false;
      state.data = [];
    });
  },
});

// export const {} = Slice.actions;

export const GetUserAdsLoadingState = (state) =>
  state.displayUserAdsSlice.loading;
export const GetUserAdsState = (state) => state.displayUserAdsSlice.data;

export default Slice.reducer;
