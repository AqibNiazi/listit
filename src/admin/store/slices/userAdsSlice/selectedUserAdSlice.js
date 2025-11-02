import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { GetAds } from "../../../utilities/Generaic functions/apis/AdsApis";

const initialState = {
  SelectedAd: "all",
};

export const Slice = createSlice({
  name: "SelectedAdSlice",
  initialState,
  reducers: {
    setSelectedAd: (state, action) => {
      state.SelectedAd = action.payload;
    },
  },
});

export const { setSelectedAd } = Slice.actions;

export const GetSelectedUserAdState = (state) =>
  state.selectedUserAdSlice.SelectedAd;
// export const attributes = (state) => state.AddOptionSlice.attributes;

export default Slice.reducer;
