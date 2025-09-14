"use client";

import { useEffect, ReactNode, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "@/lib/store";
import { initializeAuth } from "@/lib/store/slices/authSlice";

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const dispatch = useDispatch<AppDispatch>();
  const [isClient, setIsClient] = useState(false);
  const [hasInitialized, setHasInitialized] = useState(false);

  // Safely access auth state with fallback
  const authState = useSelector(
    (state: RootState) =>
      state.auth || {
        isAuthenticated: false,
        isLoading: false,
        user: null,
        token: null,
        error: null,
      }
  );

  const { isAuthenticated, isLoading } = authState;

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    // Only initialize auth once on the client side
    if (isClient && !hasInitialized) {
      setHasInitialized(true);

      // Use a timeout to prevent blocking the UI
      const timeoutId = setTimeout(() => {
        try {
          dispatch(initializeAuth()).catch((error) => {
            console.warn("Auth initialization failed:", error);
            // Don't crash the app, just log the error
          });
        } catch (error) {
          console.warn("Error dispatching auth initialization:", error);
        }
      }, 500); // Small delay to ensure the app is fully loaded

      return () => clearTimeout(timeoutId);
    }
  }, [dispatch, isClient, hasInitialized]);

  return <>{children}</>;
};

// Higher-order component for protecting routes
interface ProtectedRouteProps {
  children: ReactNode;
  fallback?: ReactNode;
  requireAuth?: boolean;
  requireAdmin?: boolean;
  requireVerified?: boolean;
}

export const ProtectedRoute = ({
  children,
  fallback = <div>Loading...</div>,
  requireAuth = true,
  requireAdmin = false,
  requireVerified = false,
}: ProtectedRouteProps) => {
  // Safely access auth state with fallback
  const authState = useSelector(
    (state: RootState) =>
      state.auth || {
        isAuthenticated: false,
        isLoading: false,
        user: null,
        token: null,
        error: null,
      }
  );

  const { isAuthenticated, isLoading, user } = authState;

  // Show loading while checking authentication
  if (isLoading) {
    return <>{fallback}</>;
  }

  // Check authentication requirement
  if (requireAuth && !isAuthenticated) {
    return <div>Please log in to access this page.</div>;
  }

  // Check admin requirement
  if (
    requireAdmin &&
    (!user || (user.role !== "admin" && user.role !== "superuser"))
  ) {
    return <div>You don't have permission to access this page.</div>;
  }

  // Check verification requirement
  if (requireVerified && (!user || !user.is_verified)) {
    return <div>Please verify your account to access this page.</div>;
  }

  return <>{children}</>;
};

// Component for conditional rendering based on auth status
interface AuthConditionalProps {
  children: ReactNode;
  fallback?: ReactNode;
  condition:
    | "authenticated"
    | "unauthenticated"
    | "admin"
    | "verified"
    | "loading";
}

export const AuthConditional = ({
  children,
  fallback = null,
  condition,
}: AuthConditionalProps) => {
  // Safely access auth state with fallback
  const authState = useSelector(
    (state: RootState) =>
      state.auth || {
        isAuthenticated: false,
        isLoading: false,
        user: null,
        token: null,
        error: null,
      }
  );

  const { isAuthenticated, isLoading, user } = authState;

  const shouldShow = (() => {
    switch (condition) {
      case "authenticated":
        return isAuthenticated;
      case "unauthenticated":
        return !isAuthenticated;
      case "admin":
        return (
          isAuthenticated &&
          user &&
          (user.role === "admin" || user.role === "superuser")
        );
      case "verified":
        return isAuthenticated && user && user.is_verified;
      case "loading":
        return isLoading;
      default:
        return false;
    }
  })();

  return shouldShow ? <>{children}</> : <>{fallback}</>;
};
