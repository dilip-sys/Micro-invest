import { Globe, ChevronDown, Check } from "lucide-react";
import { useLocale } from "@/hooks/use-locale";
import { LOCALES, type Locale } from "@/i18n/dictionary";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

/**
 * Language switcher. The brand is light-only (the landing matches a light design),
 * so there is no theme toggle. `tone="onDark"` styles the trigger for dark panels
 * such as the hero nav.
 */
export function ThemeLangControls({
  compact = false,
  tone = "default",
}: { compact?: boolean; tone?: "default" | "onDark" }) {
  const { locale, setLocale } = useLocale();
  const current = LOCALES.find((l) => l.code === locale) ?? LOCALES[0];

  const triggerClass =
    tone === "onDark"
      ? "gap-2 rounded-full border border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white"
      : "gap-2 rounded-xl border border-border/60";

  return (
    <div className="flex items-center gap-2">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="sm" className={triggerClass}>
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
    </div>
  );
}
