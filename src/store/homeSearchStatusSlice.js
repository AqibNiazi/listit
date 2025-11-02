import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  homeStatusName: "All",
};

// Create an async thunk for fetching category

const HomeSearchValuesSlice = createSlice({
  name: "adsData",
  initialState,
  reducers: {
    setHomeStatus: (state, action) => {
      state.homeStatusName = action.payload;
    },
  },
});

export const { setHomeStatus } = HomeSearchValuesSlice.actions;
export const homeStatusState = (state) =>
  state.homeSearchValuesSlice.homeStatusName;
export default HomeSearchValuesSlice.reducer;
