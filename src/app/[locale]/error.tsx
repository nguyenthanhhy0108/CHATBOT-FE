"use client";

import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Button } from "../../components/ui/button";
import { cn } from "@/lib/utils";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useTranslations('error');
  
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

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

