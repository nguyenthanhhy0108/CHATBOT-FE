import Link from "next/link";
import { Button } from "../components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <div className={cn("flex min-h-screen items-center justify-center bg-background font-sans")}>
      <main className={cn("flex flex-col items-center justify-center gap-6 text-center px-4")}>
        <div className={cn("flex flex-col items-center gap-4")}>
          <h1 className={cn("text-9xl font-bold text-primary")}>404</h1>
          <h2 className={cn("text-3xl font-semibold text-foreground")}>
            Page Not Found
          </h2>
          <p className={cn("max-w-md text-lg leading-8 text-muted-foreground")}>
            The page you're looking for doesn't exist or has been moved.
          </p>
        </div>
        <div className={cn("flex flex-col gap-4 sm:flex-row")}>
          <Button asChild variant="default" size="lg" title="Go to home page">
            <Link href="/">Go Home</Link>
          </Button>
          <Button asChild variant="outline" size="lg" title="Go to chat page">
            <Link href="/chat">Go to Chat</Link>
          </Button>
        </div>
      </main>
    </div>
  );
}

