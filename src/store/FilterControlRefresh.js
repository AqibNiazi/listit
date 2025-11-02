import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  reloadId: null,
  attributeId: null,
  modelReloadId: null,
  modelAttributeId: null,

  dependentData: [],
};
const FilterControlRefresh = createSlice({
  name: "FilterControlRefresh",
  initialState,
  reducers: {
    setControlIds(state, action) {
      state.reloadId = action.payload[0];
      state.attributeId = action.payload[1];
    },
    setModelControlIds(state, action) {
      state.modelReloadId = action.payload[0];
      state.modelAttributeId = action.payload[1];
    },
    setDependentData(state, action) {
      state.dependentData = action.payload;
    },
  },
});

export const { setControlIds, setDependentData, setModelControlIds } =
  FilterControlRefresh.actions;
export const reloadIDState = (state) => state.FilterControlRefresh.reloadId;
export const attributeIdState = (state) =>
  state.FilterControlRefresh.attributeId;
export const modelreloadIDState = (state) =>
  state.FilterControlRefresh.modelReloadId;
export const modelattributeIdState = (state) =>
  state.FilterControlRefresh.modelAttributeId;
export const dependentDataState = (state) =>
  state.FilterControlRefresh.dependentData;

export default FilterControlRefresh.reducer;
