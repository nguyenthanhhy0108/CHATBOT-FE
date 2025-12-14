import { getTranslations } from "next-intl/server";
import { cn } from "@/lib/utils";

export default async function Loading() {
  const t = await getTranslations('loading');
  
  return (
    <div className={cn("flex min-h-screen items-center justify-center bg-background font-sans")}>
      <main className={cn("flex flex-col items-center justify-center gap-6")}>
        <div className={cn("relative")}>
          <div className={cn("h-16 w-16 animate-spin rounded-full border-4 border-muted border-t-primary")}></div>
        </div>
        <div className={cn("flex flex-col items-center gap-2")}>
          <h2 className={cn("text-xl font-semibold text-foreground")}>{t('title')}</h2>
          <p className={cn("text-sm text-muted-foreground")}>
            {t('message')}
          </p>
        </div>
      </main>
    </div>
  );
}

