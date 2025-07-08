// src/utils/useAuthViewModel.js
import { useDispatch, useSelector } from 'react-redux';

export const useAuthViewModel = ({
  selectAuthState,
  loginAction,
  logoutAction
}) => {
  const dispatch = useDispatch();
  const {
    loading,
    error,
    isAuthenticated,
    token,
    user
  } = useSelector(selectAuthState);

  const login = (formData) => dispatch(loginAction(formData));
  const logout = () => dispatch(logoutAction());

  return {
    loading,
    error,
    isAuthenticated,
    token,
    user,
    login,
    logout,
  };
};
