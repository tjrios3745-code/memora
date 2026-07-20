"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

type Theme = "light" | "dark" | "system";

type ThemeContextType = {
  theme: Theme;
  resolvedTheme: "light" | "dark";
  setTheme: (theme: Theme) => void;
};

const ThemeContext =
  createContext<ThemeContextType | null>(null);

export function ThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [theme, setThemeState] =
    useState<Theme>("system");

  const [resolvedTheme, setResolvedTheme] =
    useState<"light" | "dark">("dark");

  useEffect(() => {
    const saved =
      localStorage.getItem("memora-theme") as Theme;

    if (
      saved === "light" ||
      saved === "dark" ||
      saved === "system"
    ) {
      setThemeState(saved);
    }
  }, []);

  useEffect(() => {
    const media =
      window.matchMedia(
        "(prefers-color-scheme: dark)"
      );

    function applyTheme() {
      const finalTheme =
        theme === "system"
          ? media.matches
            ? "dark"
            : "light"
          : theme;

      setResolvedTheme(finalTheme);

      document.documentElement.classList.remove(
        "light",
        "dark"
      );

      document.documentElement.classList.add(
        finalTheme
      );
    }

    applyTheme();

    media.addEventListener("change", applyTheme);

    return () =>
      media.removeEventListener(
        "change",
        applyTheme
      );
  }, [theme]);

  function setTheme(theme: Theme) {
    localStorage.setItem(
      "memora-theme",
      theme
    );

    setThemeState(theme);
  }

  return (
    <ThemeContext.Provider
      value={{
        theme,
        resolvedTheme,
        setTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context =
    useContext(ThemeContext);

  if (!context) {
    throw new Error(
      "useTheme deve ser usado dentro do ThemeProvider."
    );
  }

  return context;
}