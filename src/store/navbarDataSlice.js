import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  navbarData: [],
};

export const Slice = createSlice({
  name: "navbarDataSlice",
  initialState,
  reducers: {
    setNavbarData: (state, action) => {
      state.navbarData = action.payload;
    },
  },
});

// Action creators are generated for each case reducer function
export const { setNavbarData } = Slice.actions;

//states

export const navbarDataState = (state) => state.navbarDataSlice.navbarData;

export default Slice.reducer;
