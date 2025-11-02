import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  filtersValues: {
    Title: "",
    Price: {
      startPrice: "",
      endPrice: "",
    },
    Kilometers: {
      startKilometer: "",
      endKilometer: "",
    },
    Year: {
      startYear: "",
      endYear: "",
    },
    Emirates: "",
    Make: "",
    Trim: "",
    Title: "",
    Category: "",
    advancedFiltersState: {},
  },
};

// Create an async thunk for fetching category

const FilterValues = createSlice({
  name: "filtervalues",
  initialState,
  reducers: {
    setPriceFilterValue: (state, action) => {
      let { mainKey, mainKeyStart, mainKeyEnd } = action.payload;
      if (mainKey) {
        state.filtersValues[mainKey][mainKeyStart.key] = mainKeyStart.value;
        state.filtersValues[mainKey][mainKeyEnd.key] = mainKeyEnd.value;
      }
    },
    setSingleFilters: (state, action) => {
      let { key, value } = action.payload;
      state.filtersValues[key] = value;
    },
    setadvanceFiltersState: (state, action) => {
      let { key, value } = action.payload;
      if (!state.filtersValues.advancedFiltersState) {
        state.filtersValues.advancedFiltersState = {};
      }
      if (!state.filtersValues.advancedFiltersState[key]) {
        state.filtersValues.advancedFiltersState[key] = "";
      }
      if (state.filtersValues.advancedFiltersState[key] === value) {
        state.filtersValues.advancedFiltersState = {
          ...state.filtersValues.advancedFiltersState,
          [key]: "",
        };
        return;
      }
      state.filtersValues.advancedFiltersState = {
        ...state.filtersValues.advancedFiltersState,
        [key]: value,
      };
    },

    ClearAdvanceFilterReducer: (state) => {
      state.filtersValues.advancedFiltersState = {};
    },
    setTitleReducer: (state, action) => {
      state.filtersValues = { ...state.filtersValues, Title: action.payload };
    },
    unSetFiltersValues: (state, action) => {
      return (state = initialState);
    },
  },
});

export const {
  setPriceFilterValue,
  unSetFiltersValues,
  setTitleReducer,
  setSingleFilters,
  setadvanceFiltersState,
  ClearAdvanceFilterReducer,
} = FilterValues.actions;
export const filterValuesState = (state) => state.filterValues.filtersValues;
export default FilterValues.reducer;
