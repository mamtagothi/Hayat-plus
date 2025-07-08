// src/viewmodels/useAuthVM.js
import { useAuthViewModel } from '../utils/useAuthViewModel';
import { loginUser, logout } from '../models/authSlice';

export const useAuthVM = () =>
  useAuthViewModel({
    selectAuthState: (state) => state.auth,
    loginAction: loginUser,
    logoutAction: logout,
  });
