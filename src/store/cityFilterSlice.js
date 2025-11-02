import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  selectedCity: null,
};

export const Slice = createSlice({
  name: "cityFilterSlice",
  initialState,
  reducers: {
    SetCity: (state, action) => {
      state.selectedCity = action.payload;
    },
  },
});

// Action creators are generated for each case reducer function
export const { SetCity } = Slice.actions;

//states

export const CityFilterDataState = (state) =>
  state.cityFilterSlice.selectedCity;

export default Slice.reducer;
