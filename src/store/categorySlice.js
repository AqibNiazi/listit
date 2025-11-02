import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { adminBaseURL, adminEndPoints } from "@api/constants";

export const STATUS = Object.freeze({
  IDLE: "idle",
  ERROR: "error",
  LOADING: "loading",
});

const initialState = {
  selectedMainCategory: [],
  selectedCategoryId: "",
  categoryData: [],
  selectedCategory: [],
  status: STATUS.IDLE,
};

// Create an async thunk for fetching category
export const fetchCategory = createAsyncThunk(
  "category/fetch",
  async (parent_id) => {
    const response = await adminBaseURL.get(
      `${adminEndPoints.category}?parent_id=${parent_id}`
    );
    return response.data?.data;
  }
);

const categorySlice = createSlice({
  name: "category",
  initialState,
  reducers: {
    addSelectedMainCategory: (state, action) => {
      state.selectedMainCategory = action.payload;
    },
    addSelectedCategoryId: (state, action) => {
      state.selectedCategoryId = action.payload;
    },
    addSelectedCategory: (state, action) => {
      state.selectedCategory.push(action.payload);
    },
    removeSelectedCategory: (state, action) => {
      let arr = state.selectedCategory;
      let index = arr.findIndex((items) => items?.id === action.payload.id);
      arr.splice(index + 1);
      state.selectedCategory = arr;
    },
  },
  // Use extraReducers for createAsyncThunk actions
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategory.pending, (state) => {
        state.status = STATUS.LOADING;
      })
      .addCase(fetchCategory.fulfilled, (state, action) => {
        state.categoryData = action.payload;
        state.status = STATUS.IDLE;
      })
      .addCase(fetchCategory.rejected, (state) => {
        state.status = STATUS.ERROR;
      });
  },
});

export const {
  addSelectedCategory,
  addSelectedMainCategory,
  addSelectedCategoryId,
  removeSelectedCategory,
} = categorySlice.actions;

export default categorySlice.reducer;
