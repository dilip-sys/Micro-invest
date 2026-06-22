import { createContext, useCallback, useContext, useEffect, useMemo, type ReactNode } from "react";

type Theme = "light" | "dark";
type Ctx = { theme: Theme; toggle: () => void; setTheme: (t: Theme) => void };

const ThemeContext = createContext<Ctx | null>(null);

/**
 * The Micro Invest brand is light-only — the landing matches a light design with no
 * dark variant. The theme is therefore pinned to "light"; `toggle`/`setTheme` are kept
 * as no-ops so existing consumers keep working. Any stale `dark` preference saved by an
 * earlier build is cleared on mount.
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    document.documentElement.classList.remove("dark");
    try {
      localStorage.setItem("mi.theme", "light");
    } catch {
      /* ignore */
    }
  }, []);

  const noop = useCallback(() => {}, []);
  const value = useMemo<Ctx>(() => ({ theme: "light", toggle: noop, setTheme: noop }), [noop]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside ThemeProvider");
  return ctx;
}
