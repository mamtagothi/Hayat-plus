// src/features/auth/authSlice.js
import { createAuthSlice } from '../utils/createEntitySlice';
import { createGenericThunk } from '../utils/thunkFactory';
import { apiPost } from '../utils/apiUtils';
import API_ENDPOINTS from '../api/apiConfig';

// Reuse login thunk
export const loginUser = createGenericThunk('auth/loginUser', async (credentials) =>
  apiPost(API_ENDPOINTS.LOGIN, credentials)
);

// Create the reusable slice
const authSlice = createAuthSlice({
  name: 'auth',
  loginThunk: loginUser,
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
