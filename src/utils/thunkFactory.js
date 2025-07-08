// src/utils/thunkFactory.js
import { createAsyncThunk } from '@reduxjs/toolkit';

export const createGenericThunk = (type, apiCall) =>
  createAsyncThunk(type, async (args, thunkAPI) => {
    try {
      return await apiCall(args);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || 'Something went wrong');
    }
  });
