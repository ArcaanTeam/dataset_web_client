"use client";

import type React from "react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/hooks/use-auth";
import useI18n from "@/hooks/use-i18n";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function LoginForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { login } = useAuth();
  const router = useRouter();
  const t = useTranslations();
  const { isRTL } = useI18n();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await login({ username, password });
      router.push("/dashboard");
    } catch (err) {
      setError("Invalid credentials. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader
        className={`text-center ${isRTL ? "text-right" : "text-left"}`}
      >
        <CardTitle className="text-2xl font-bold">
          {t("auth.welcomeBack")}
        </CardTitle>
        <CardDescription>{t("auth.signInToAccount")}</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label
              htmlFor="username"
              className={isRTL ? "text-right block" : "text-left block"}
            >
              {t("auth.username")}
            </Label>
            <Input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              className={`bg-input ${isRTL ? "text-right" : "text-left"} ${
                isRTL ? "placeholder:text-right" : "placeholder:text-left"
              }`}
              placeholder={t("auth.enterUsername")}
            />
          </div>
          <div className="space-y-2">
            <Label
              htmlFor="password"
              className={isRTL ? "text-right block" : "text-left block"}
            >
              {t("auth.password")}
            </Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className={`bg-input ${isRTL ? "text-right" : "text-left"} ${
                isRTL ? "placeholder:text-right" : "placeholder:text-left"
              }`}
              placeholder={t("auth.enterPassword")}
            />
          </div>
          {error && (
            <div
              className={`text-destructive text-sm ${
                isRTL ? "text-right" : "text-left"
              }`}
            >
              {error}
            </div>
          )}
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? t("auth.signingIn") : t("auth.login")}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
