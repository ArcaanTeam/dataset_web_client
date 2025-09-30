"use client";

import { Languages } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import useI18n from "@/hooks/use-i18n";
import { Locale } from "@/config/i18n";

const languages = {
  en: { name: "English", flag: "🇺🇸" },
  fa: { name: "فارسی", flag: "🇮🇷" },
};

export default function LanguageSwitcher() {
  const { locale, changeLocale, isRTL: isRTL } = useI18n();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon">
          <Languages className="h-[1.2rem] w-[1.2rem]" />
          <span className="sr-only">Switch language</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align={isRTL ? "start" : "end"}>
        {Object.entries(languages).map(([code, { name, flag }]) => (
          <DropdownMenuItem
            key={code}
            onClick={() => changeLocale(code as Locale)}
            className={`flex items-center gap-2 ${
              locale === code ? "bg-accent" : ""
            }`}
          >
            <span className="text-lg">{flag}</span>
            <span className={isRTL ? "font-medium" : ""}>{name}</span>
            {locale === code && (
              <span className="ml-auto text-xs text-muted-foreground">✓</span>
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
