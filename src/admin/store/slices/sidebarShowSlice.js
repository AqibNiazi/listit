import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isShow: false,
};

export const Slice = createSlice({
  name: "showSidebarSlice",
  initialState,
  reducers: {
    changeIsShow: (state, action) => {
      state.isShow = action.payload;
    },
  },
});

// Action creators are generated for each case reducer function
export const { changeIsShow } = Slice.actions;

export default Slice.reducer;
