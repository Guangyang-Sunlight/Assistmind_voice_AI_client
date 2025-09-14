"use client";

import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { initializeAuth } from "@/lib/store/slices/authSlice";

interface AuthProviderProps {
  children: React.ReactNode;
}

export default function AuthProvider({ children }: AuthProviderProps) {
  const dispatch = useAppDispatch();
  const { isAuthenticated, isLoading } = useAppSelector((state) => state.auth);

  useEffect(() => {
    // Initialize authentication on app startup
    if (!isAuthenticated && !isLoading) {
      dispatch(initializeAuth());
    }
  }, [dispatch, isAuthenticated, isLoading]);

  return <>{children}</>;
}
