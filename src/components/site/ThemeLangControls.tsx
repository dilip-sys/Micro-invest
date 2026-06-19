import { useState } from "react";
import { Moon, Sun, Globe, ChevronDown, Check } from "lucide-react";
import { useTheme } from "@/hooks/use-theme";
import { useLocale } from "@/hooks/use-locale";
import { LOCALES, type Locale } from "@/i18n/dictionary";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

export function ThemeLangControls({ compact = false }: { compact?: boolean }) {
  const { theme, toggle } = useTheme();
  const { locale, setLocale } = useLocale();
  const current = LOCALES.find((l) => l.code === locale) ?? LOCALES[0];

  return (
    <div className="flex items-center gap-2">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="sm" className="gap-2 rounded-xl border border-border/60">
            <Globe className="h-4 w-4 opacity-70" />
            <span className="text-[13px]">{current.flag}</span>
            {!compact && <span className="text-[13px]">{current.code.toUpperCase()}</span>}
            <ChevronDown className="h-3.5 w-3.5 opacity-50" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="min-w-[160px]">
          {LOCALES.map((l) => (
            <DropdownMenuItem key={l.code} onClick={() => setLocale(l.code as Locale)} className="cursor-pointer">
              <span className="mr-2">{l.flag}</span>
              <span className="flex-1">{l.label}</span>
              {l.code === locale && <Check className="h-3.5 w-3.5 text-primary" />}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
      <Button variant="ghost" size="icon" onClick={toggle} aria-label="Toggle theme" className="rounded-xl border border-border/60">
        {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      </Button>
    </div>
  );
}
