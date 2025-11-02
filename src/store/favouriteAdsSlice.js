import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { clientBaseURL, clientEndPoints } from "@api/constants";

export const STATUS = Object.freeze({
  IDLE: "idle",
  ERROR: "error",
  LOADING: "loading",
});

const initialState = {
  favouriteAdsList: [],
  status: STATUS.IDLE,
};

// Create an async thunk for fetching category
export const fetchFavouriteAds = createAsyncThunk(
  "favouriteAds/fetch",
  async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await clientBaseURL.get(clientEndPoints.favouriteAds, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return response?.data?.data;
    } catch (error) {
      if (error?.response) {
        console.error(
          error?.response?.data?.error ||
            error?.response?.data?.message ||
            "Something went wrong!"
        );
      }
    }
  }
);

const FavouriteAdsSlice = createSlice({
  name: "favouriteAds",
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(fetchFavouriteAds.pending, (state) => {
        state.status = STATUS.LOADING;
      })
      .addCase(fetchFavouriteAds.fulfilled, (state, action) => {
        state.favouriteAdsList = action.payload;
        state.status = STATUS.IDLE;
      })
      .addCase(fetchFavouriteAds.rejected, (state) => {
        state.status = STATUS.ERROR;
      });
  },
});

export default FavouriteAdsSlice.reducer;
