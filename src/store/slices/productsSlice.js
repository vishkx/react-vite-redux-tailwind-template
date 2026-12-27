import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

// Demo request to a public API. Swap it for `api` from "@/lib/api" to call your own backend.
export const fetchProducts = createAsyncThunk("products/fetch", async () => {
  const { data } = await axios.get("https://dummyjson.com/products?limit=5");
  return data.products;
});

const productsSlice = createSlice({
  name: "products",
  initialState: { items: [], status: "idle" },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchProducts.fulfilled, (state, { payload }) => {
        state.status = "succeeded";
        state.items = payload;
      })
      .addCase(fetchProducts.rejected, (state) => {
        state.status = "failed";
      });
  },
});

export default productsSlice.reducer;
