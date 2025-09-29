"use client";

import { LoginForm } from "@/components/features/auth/login-form";
import { SignupForm } from "@/components/features/auth/signup-form";
import LanguageSwitcher from "@/components/features/theme/language-switcher";
import ThemeToggle from "@/components/features/theme/theme-toggle";
import { Button } from "@/components/ui/button";
import { Database, Shield, TrendingUp, Users } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [signupSuccess, setSignupSuccess] = useState(false);
  const t = useTranslations();

  const handleSignupSuccess = () => {
    setSignupSuccess(true);
    setTimeout(() => {
      setIsLogin(true);
      setSignupSuccess(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background flex">
      <div className="absolute top-4 ltr:right-4 rtl:left-4 flex items-center gap-2 z-10">
        <ThemeToggle />
        <LanguageSwitcher />
      </div>

      {/* Left side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-card p-12 flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 mb-8">
            <Database className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold">{t("auth.logo")}</span>
          </div>

          <h1 className="text-4xl font-bold mb-6 text-balance">
            {t("auth.landing.title")}
          </h1>

          <p className="text-xl text-muted-foreground mb-12 text-pretty">
            {t("auth.landing.description")}
          </p>

          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <TrendingUp className="h-5 w-5 text-primary" />
                <span className="font-semibold">
                  {t("auth.feature1.title")}
                </span>
              </div>
              <p className="text-sm text-muted-foreground">
                {t("auth.feature1.description")}
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Shield className="h-5 w-5 text-primary" />
                <span className="font-semibold">
                  {t("auth.feature2.title")}
                </span>
              </div>
              <p className="text-sm text-muted-foreground">
                {t("auth.feature2.description")}
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Users className="h-5 w-5 text-primary" />
                <span className="font-semibold">
                  {t("auth.feature3.title")}
                </span>
              </div>
              <p className="text-sm text-muted-foreground">
                {t("auth.feature3.description")}
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Database className="h-5 w-5 text-primary" />
                <span className="font-semibold">
                  {t("auth.feature4.title")}
                </span>
              </div>
              <p className="text-sm text-muted-foreground">
                {t("auth.feature4.description")}
              </p>
            </div>
          </div>
        </div>

        <div className="text-sm text-muted-foreground">
          {t("auth.trustedBy")}
        </div>
      </div>

      {/* Right side - Auth forms */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {signupSuccess && (
            <div className="mb-6 p-4 bg-primary/10 border border-primary/20 rounded-lg text-center">
              <p className="text-primary font-medium">
                {t("auth.signupSuccess.message")}
              </p>
              <p className="text-sm text-muted-foreground">
                {t("auth.signupSuccess.redirect")}
              </p>
            </div>
          )}

          {isLogin ? (
            <div className="space-y-6">
              <LoginForm />
              <div className="text-center">
                <p className="text-sm text-muted-foreground">
                  {t("auth.noAccount")}{" "}
                  <Button
                    variant="link"
                    className="p-0 h-auto font-medium text-primary"
                    onClick={() => setIsLogin(false)}
                  >
                    {t("auth.signup")}
                  </Button>
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <SignupForm onSuccess={handleSignupSuccess} />
              <div className="text-center">
                <p className="text-sm text-muted-foreground">
                  {t("auth.hasAccount")}{" "}
                  <Button
                    variant="link"
                    className="p-0 h-auto font-medium text-primary"
                    onClick={() => setIsLogin(true)}
                  >
                    {t("auth.login")}
                  </Button>
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
