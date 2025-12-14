import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Button } from "../../components/ui/button";
import { cn } from "@/lib/utils";

export default async function NotFound() {
  const t = await getTranslations('notFound');
  
  return (
    <div className={cn("flex min-h-screen items-center justify-center bg-background font-sans")}>
      <main className={cn("flex flex-col items-center justify-center gap-6 text-center px-4")}>
        <div className={cn("flex flex-col items-center gap-4")}>
          <h1 className={cn("text-9xl font-bold text-primary")}>404</h1>
          <h2 className={cn("text-3xl font-semibold text-foreground")}>
            {t('title')}
          </h2>
          <p className={cn("max-w-md text-lg leading-8 text-muted-foreground")}>
            {t('message')}
          </p>
        </div>
        <div className={cn("flex flex-col gap-4 sm:flex-row")}>
          <Button asChild variant="default" size="lg" title={t('goToHomePage')}>
            <Link href="/">{t('goHome')}</Link>
          </Button>
          <Button asChild variant="outline" size="lg" title={t('goToChatPage')}>
            <Link href="/chat">{t('goToChat')}</Link>
          </Button>
        </div>
      </main>
    </div>
  );
}

