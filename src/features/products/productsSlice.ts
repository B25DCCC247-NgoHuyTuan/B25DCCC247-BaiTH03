import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { FetchStatus, Product } from '../../types';
import type { RootState } from '../../app/store';

const API_URL = 'https://fakestoreapi.com/products';

interface ProductsState {
  items: Product[];
  status: FetchStatus;
  error: string | null;
}

const initialState: ProductsState = {
  items: [],
  status: 'idle',
  error: null,
};

export const fetchProducts = createAsyncThunk<Product[], void, { rejectValue: string }>(
  'products/fetchProducts',
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch(API_URL);
      if (!response.ok) {
        return rejectWithValue(`Lỗi máy chủ (HTTP ${response.status})`);
      }
      return (await response.json()) as Product[];
    } catch {
      return rejectWithValue('Không thể kết nối đến máy chủ. Vui lòng thử lại.');
    }
  },
);

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload ?? action.error.message ?? 'Đã xảy ra lỗi';
      });
  },
});

export const selectProducts = (state: RootState): Product[] => state.products.items;
export const selectProductsStatus = (state: RootState): FetchStatus => state.products.status;
export const selectProductsError = (state: RootState): string | null => state.products.error;
export const selectProductById = (state: RootState, id: number): Product | undefined =>
  state.products.items.find((p) => p.id === id);

export default productsSlice.reducer;
