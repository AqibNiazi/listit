import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isAdminLoggedIn: false,
  admindata: null,
};

export const Slice = createSlice({
  name: "adminSlice",
  initialState,
  reducers: {
    setAdminData: (state, action) => {
      state.isAdminLoggedIn = true;
      state.admindata = action.payload;
    },
    unsetAdminData: (state, action) => {
      state.isAdminLoggedIn = false;
      state.admindata = null;
    },
  },
});

// Action creators are generated for each case reducer function
export const { setAdminData, unsetAdminData } = Slice.actions;
export const adminDataState = (state) => state.adminSlice.admindata;
export default Slice.reducer;
