"use client";

import { UnauthorizedError } from "@/lib/errors";
import { useEffect } from "react";

export default function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    const handleUnauthorized = (event: PromiseRejectionEvent) => {
      const error = event.reason;
      
      const isUnauthorized = 
        error instanceof UnauthorizedError ||
        error?.name === "UnauthorizedError" ||
        error?.digest === "UNAUTHORIZED" ||
        error?.message === "UNAUTHORIZED";

      if (isUnauthorized) {
        console.log("Unauthorized error detected, redirecting to login...");
        
        event.preventDefault();
        
        if (typeof window !== 'undefined') {
          sessionStorage.clear();
          localStorage.removeItem('queryClient');
        }
        
        if (window.location.pathname !== "/login") {
          window.location.href = "/login";
        }
      }
    };

    window.addEventListener("unhandledrejection", handleUnauthorized);

    return () => {
      window.removeEventListener("unhandledrejection", handleUnauthorized);
    };
  }, []);

  return <>{children}</>;
}