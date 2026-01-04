"use client";

import { Link } from "@/i18n/navigation";
import { UnauthorizedError } from "@/lib/errors";
import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";
import { useEffect } from "react";
import { Button } from "../../components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useTranslations('error');
  
  useEffect(() => {
    // Check if it's an unauthorized error
    const isUnauthorized = 
      error instanceof UnauthorizedError ||
      error?.name === "UnauthorizedError" ||
      error?.digest === "UNAUTHORIZED" ||
      error?.message === "UNAUTHORIZED";

    if (isUnauthorized) {
      console.log("Unauthorized error detected, redirecting to login...");
      
      // Clear cache
      if (typeof window !== 'undefined') {
        sessionStorage.clear();
        try {
          localStorage.clear(); // Clear all localStorage
        } catch (e) {
          // Ignore
        }
      }
      
      const redirectUrl = process.env.NEXT_PUBLIC_LOGIN_URL as string;
      console.log("Redirecting to:", redirectUrl);
      window.location.replace(redirectUrl);
      return;
    }

    // Log other errors
    console.error(error);
  }, [error]);

  // Check if it's unauthorized error for rendering
  const isUnauthorized = 
    error instanceof UnauthorizedError ||
    error?.name === "UnauthorizedError" ||
    error?.digest === "UNAUTHORIZED" ||
    error?.message === "UNAUTHORIZED";

  // Show loading state while redirecting
  if (isUnauthorized) {
    return (
      <div className={cn("flex min-h-screen items-center justify-center bg-background font-sans")}>
        <main className={cn("flex flex-col items-center justify-center gap-6 text-center px-4")}>
          <div className={cn("flex flex-col items-center gap-4")}>
            <div className={cn("h-16 w-16 animate-spin rounded-full border-4 border-primary border-t-transparent")}></div>
            <h2 className={cn("text-2xl font-semibold text-foreground")}>
              Redirecting to login...
            </h2>
            <p className={cn("text-muted-foreground")}>
              Please wait...
            </p>
          </div>
        </main>
      </div>
    );
  }

  // Normal error UI
  return (
    <div className={cn("flex min-h-screen items-center justify-center bg-background font-sans")}>
      <main className={cn("flex flex-col items-center justify-center gap-6 text-center px-4")}>
        <div className={cn("flex flex-col items-center gap-4")}>
          <div className={cn("flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10")}>
            <svg
              className={cn("h-8 w-8 text-destructive")}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
          </div>
          <h2 className={cn("text-3xl font-semibold text-foreground")}>
            {t('title')}
          </h2>
          <p className={cn("max-w-md text-lg leading-8 text-muted-foreground")}>
            {error.message || t('message')}
          </p>
          {error.digest && (
            <p className={cn("text-xs text-muted-foreground")}>
              {t('errorId')}: {error.digest}
            </p>
          )}
        </div>
        <div className={cn("flex flex-col gap-4 sm:flex-row")}>
          <Button onClick={reset} variant="default" size="lg" title={t('tryAgain')}>
            {t('tryAgain')}
          </Button>
          <Button asChild variant="outline" size="lg" title={t('goHome')}>
            <Link href="/">{t('goHome')}</Link>
          </Button>
        </div>
      </main>
    </div>
  );
}