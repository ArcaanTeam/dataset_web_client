"use client";

import type React from "react";

import LanguageSwitcher from "@/components/modules/theme/language-switcher";
import ThemeToggle from "@/components/modules/theme/theme-toggle";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/hooks/use-auth";
import { Database, LogOut, Search, Settings, Upload, User } from "lucide-react";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import clsx from "clsx";

interface HeaderProps {
  onSearch?: (query: string) => void;
  searchQuery?: string;
}

export function Header({ onSearch, searchQuery = "" }: HeaderProps) {
  const { user, logout } = useAuth();
  const router = useRouter();
  const t = useTranslations();

  const handleLogout = () => {
    logout();
    router.push("/auth");
  };

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const query = formData.get("search") as string;
    onSearch?.(query);
  };

  return (
    <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2">
            <Database className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold text-nowrap">
              {t("nav.title")}
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-1">
            <Button variant="ghost" onClick={() => router.push("/dashboard")}>
              {t("nav.dashboard")}
            </Button>
            <Button variant="ghost" onClick={() => router.push("/seller")}>
              {t("nav.seller")}
            </Button>
            <Button variant="ghost" onClick={() => router.push("/requests")}>
              {t("nav.requests")}
            </Button>
            <Button variant="ghost" onClick={() => router.push("/files")}>
              {t("nav.files")}
            </Button>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          {onSearch && (
            <form onSubmit={handleSearch} className="hidden sm:block">
              <div className="relative">
                <Input
                  name="search"
                  placeholder={t("dashboard.search")}
                  defaultValue={searchQuery}
                  className="w-50 bg-input"
                />
                <Search
                  className={clsx(
                    "absolute top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground",
                    "ltr:right-2 rtl:left-2"
                  )}
                />
              </div>
            </form>
          )}

          <ThemeToggle />
          <LanguageSwitcher />

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="relative h-10 w-10 rounded-full"
              >
                <Avatar className="h-10 w-10">
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    {user?.fname?.[0]}
                    {user?.lname?.[0]}
                  </AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56">
              <div className="flex items-center justify-start gap-2 p-2">
                <div className="flex flex-col space-y-1 leading-none">
                  <p className="font-medium">
                    {user?.fname} {user?.lname}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    @{user?.username}
                  </p>
                </div>
              </div>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => router.push("/seller")}>
                <Upload className="h-4 w-4" />
                {t("nav.seller")}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => router.push("/profile")}>
                <User className="h-4 w-4" />
                {t("nav.profile")}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => router.push("/settings")}>
                <Settings className="h-4 w-4" />
                {t("nav.settings")}
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogout}>
                <LogOut className="h-4 w-4" />
                {t("nav.logout")}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
