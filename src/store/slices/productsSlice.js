import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

// Demo data from public/products.json. Swap it for `api` from "@/lib/api" to call your backend.
export const fetchProducts = createAsyncThunk("products/fetch", async () => {
  const start = performance.now();
  const { data, status } = await axios.get(
    `${import.meta.env.BASE_URL}products.json`,
  );
  return {
    items: data.products,
    code: status,
    ms: Math.round(performance.now() - start),
  };
});

const productsSlice = createSlice({
  name: "products",
  initialState: { items: [], status: "idle", code: null, ms: null, count: 0 },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = "loading";
        state.count += 1;
      })
      .addCase(fetchProducts.fulfilled, (state, { payload }) => {
        Object.assign(state, payload, { status: "succeeded" });
      })
      .addCase(fetchProducts.rejected, (state) => {
        state.status = "failed";
      });
  },
});

export default productsSlice.reducer;
