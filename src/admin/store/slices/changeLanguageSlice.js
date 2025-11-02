import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  language: "en",
};

export const Slice = createSlice({
  name: "languageSlice",
  initialState,
  reducers: {
    changeLanguage: (state, action) => {
      state.language = action.payload;
    },
  },
});

// Action creators are generated for each case reducer function
export const { changeLanguage } = Slice.actions;

export default Slice.reducer;
