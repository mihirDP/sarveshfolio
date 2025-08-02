"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Avoid hydration mismatch by only rendering after mount
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="w-9 h-9 text-gray-800 dark:text-white bg-white/80 dark:bg-gray-800/80 border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-[0_4px_12px_rgba(0,0,0,0.1)] dark:hover:shadow-[0_4px_12px_rgba(0,0,0,0.2)] hover:scale-105"
      title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
    >
      <div className="relative">
        <Sun
          className={`h-4 w-4 absolute transition-all duration-300 text-amber-500 ${
            theme === "dark"
              ? "opacity-100 rotate-0"
              : "opacity-0 -rotate-90 scale-50"
          }`}
        />
        <Moon
          className={`h-4 w-4 transition-all duration-300 text-indigo-400 ${
            theme === "dark"
              ? "opacity-0 rotate-90 scale-50"
              : "opacity-100 rotate-0"
          }`}
        />
      </div>
      <span className="sr-only">
        {theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      </span>
    </Button>
  );
}
