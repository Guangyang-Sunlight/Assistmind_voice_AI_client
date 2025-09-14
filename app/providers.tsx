"use client";

import { Provider } from "react-redux";

import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import { AuthProvider } from "@/components/providers/AuthProvider";
import { store } from "@/lib/store";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <AuthProvider>
        <TooltipProvider
          delayDuration={0}
          skipDelayDuration={0}
          disableHoverableContent={false}
        >
          {children}
          <Toaster />
        </TooltipProvider>
      </AuthProvider>
    </Provider>
  );
}
