// Frontend configuration
export const config = {
  // Backend API configuration
  api: {
    baseURL: process.env.NEXT_PUBLIC_API_URL || "https://api.assistmind.ai/api",
    timeout: 10000,
  },

  // Authentication configuration
  auth: {
    tokenKey: "access_token",
    refreshTokenKey: "refresh_token",
    tokenExpiryKey: "token_expiry",
  },

  // Google OAuth configuration
  google: {
    clientId: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || "",
    redirectUri:
      process.env.NEXT_PUBLIC_GOOGLE_REDIRECT_URI ||
      "https://assistmind.ai/auth/google/callback",
  },

  // App configuration
  app: {
    name: "AssistMind Voice Agent",
    version: "1.0.0",
  },

  // Routes
  routes: {
    auth: {
      signin: "/auth/signin",
      signup: "/signup/meet-agent",
      resetPassword: "/auth/reset-password",
    },
    dashboard: "/ai-agent",
    settings: "/settings",
  },
};

export default config;
