import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  language: "en",
  translationData: null,
};

export const Slice = createSlice({
  name: "languageSlice",
  initialState,
  reducers: {
    ChangeLanguage: (state, action) => {
      state.language = action.payload;
    },
    SetTranslation: (state, action) => {
      state.translationData = action.payload;
    },
  },
});

// Action creators are generated for each case reducer function
export const { ChangeLanguage, SetTranslation } = Slice.actions;

//states
export const TranslationDatastate = (state) =>
  state.translationSlice.translationData;
export const languageState = (state) => state.translationSlice.language;

export default Slice.reducer;
