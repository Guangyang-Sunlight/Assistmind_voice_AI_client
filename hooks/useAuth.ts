import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { initializeAuth, logout } from "@/lib/store/slices/authSlice";

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const { user, token, isAuthenticated, isLoading, error } = useAppSelector(
    (state) => state.auth
  );

  // Initialize auth state from localStorage on mount
  useEffect(() => {
    // Only initialize if we're on the client side
    if (typeof window !== "undefined") {
      // Always try to initialize auth state on first load
      // The initializeAuth function will handle checking localStorage and setting state
      console.log("useAuth: Initializing auth state from localStorage");
      dispatch(initializeAuth());
    }
  }, [dispatch]); // Remove token and user from dependencies to prevent infinite loops

  const handleLogout = async () => {
    await dispatch(logout());
  };

  const isAuthenticatedUser = () => {
    const result = isAuthenticated && !!token && !!user;
    console.log("useAuth: isAuthenticatedUser check:", {
      isAuthenticated,
      hasToken: !!token,
      hasUser: !!user,
      result,
    });
    return result;
  };

  const getAuthToken = () => {
    return token;
  };

  const getCurrentUser = () => {
    return user;
  };

  return {
    user,
    token,
    isAuthenticated: isAuthenticatedUser(),
    isLoading,
    error,
    logout: handleLogout,
    getAuthToken,
    getCurrentUser,
  };
};
