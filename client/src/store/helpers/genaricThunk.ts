import { createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/client';
import { selectPagination } from './pagination';
import topSellers from './../../public/mocks/TopSeller.json';


type Filters = Record<string, any>;
type Body = Record<string, any>;

export const createPostThunk = (sliceName: string, endpoint: string) => {
  return createAsyncThunk(
    `${sliceName}/post`,
    async (body: Body = {}, thunkAPI) => {
      try {
        const res = await api.post(endpoint, body);
        return res;
      } catch (err: any) {
        return thunkAPI.rejectWithValue(err.response?.data || 'Request failed');
      }
    }
  );
};

export const createPaginatedThunk = (sliceName: string, endpoint: string) => {
    return createAsyncThunk(
      `${sliceName}/fetch`,
      async (filters: Filters = {}, thunkAPI) => {
        return { data: topSellers, total: topSellers.length };
      }
    );
  
  return createAsyncThunk(
    `${sliceName}/fetch`,
    async (filters: Filters = {}, thunkAPI) => {
      try {
        const { page, perPage } = selectPagination(sliceName)(thunkAPI.getState());
        const res = await api.get(endpoint, {
          params: { ...filters, page, perPage },
        });
        return res;
      } catch (err: any) {
        return thunkAPI.rejectWithValue(err.response?.data || 'Request failed');
      }
    }
  );
};

export const createFilterGetThunk = (sliceName: string, endpoint: string) => {
  return createAsyncThunk(
    `${sliceName}/fetch`,
    async (filters: Record<string, any> = {}, thunkAPI) => {
      try {
        const res = await api.get(endpoint, { params: filters });
        return res;
      } catch (err: any) {
        return thunkAPI.rejectWithValue(err.response?.data || 'Request failed');
      }
    }
  );
};
