"use client";

import { Moon, Sun } from "lucide-react";
import { useState } from "react";
import { Button } from "./button";

export function ThemeToggle({ initialTheme }: { initialTheme: "light" | "dark" }) {
  const [theme, setTheme] = useState(initialTheme);
  const next = theme === "dark" ? "light" : "dark";
  const Icon = next === "light" ? Sun : Moon;
  return (
    <Button variant="ghost" size="compact" className="theme-toggle"
      aria-label={`Switch to ${next} theme`} title={`Switch to ${next} theme`} onClick={() => {
        document.documentElement.dataset.theme = next;
        const secure = location.protocol === "https:" ? "; Secure" : "";
        document.cookie = `node0_theme=${next}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`;
        setTheme(next);
      }}>
      <Icon size={17} aria-hidden="true" />
    </Button>
  );
}
