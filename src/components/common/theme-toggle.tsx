"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

export function ThemeToggle() {
  const { setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  const isDark = resolvedTheme === "dark";

  return (
    <button
      title="Toggle theme"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={cn(
        "w-11 h-6 hover:cursor-pointer bg-gray-300 dark:bg-gray-600 rounded-full p-0.5 flex items-center transition-all duration-300",
        isDark ? "justify-end" : "justify-start"
      )}
    >
      <div className={cn("w-5 h-5 bg-white dark:bg-black text-orange-500 dark:text-cyan-500 rounded-full flex items-center justify-center transition-all duration-75")}>
        {isDark ? <Moon size={12} /> : <Sun size={12} />}
      </div>
    </button>
  );
}

