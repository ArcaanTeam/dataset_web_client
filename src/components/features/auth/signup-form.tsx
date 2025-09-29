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
import { useState } from "react";

interface SignupFormProps {
  onSuccess: () => void;
}

export function SignupForm({ onSuccess }: SignupFormProps) {
  const [formData, setFormData] = useState({
    fname: "",
    lname: "",
    username: "",
    password: "",
    confirmPassword: "",
    phone: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { signup } = useAuth();
  const t = useTranslations();
  const { isRTL } = useI18n();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await signup(formData);
      onSuccess();
    } catch (err) {
      setError("Signup failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader
        className={`text-center ${isRTL ? "text-right" : "text-left"}`}
      >
        <CardTitle className="text-2xl font-bold">
          {t("auth.createAccount")}
        </CardTitle>
        <CardDescription>{t("auth.joinDataMarket")}</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div
            className={`grid grid-cols-2 gap-4 ${
              isRTL ? "flex-row-reverse" : ""
            }`}
          >
            <div className="space-y-2">
              <Label
                htmlFor="fname"
                className={isRTL ? "text-right block" : "text-left block"}
              >
                {t("auth.firstName")}
              </Label>
              <Input
                id="fname"
                type="text"
                value={formData.fname}
                onChange={(e) => handleChange("fname", e.target.value)}
                required
                className={`bg-input ${isRTL ? "text-right" : "text-left"} ${
                  isRTL ? "placeholder:text-right" : "placeholder:text-left"
                }`}
                placeholder={t("auth.enterFirstName")}
              />
            </div>
            <div className="space-y-2">
              <Label
                htmlFor="lname"
                className={isRTL ? "text-right block" : "text-left block"}
              >
                {t("auth.lastName")}
              </Label>
              <Input
                id="lname"
                type="text"
                value={formData.lname}
                onChange={(e) => handleChange("lname", e.target.value)}
                required
                className={`bg-input ${isRTL ? "text-right" : "text-left"} ${
                  isRTL ? "placeholder:text-right" : "placeholder:text-left"
                }`}
                placeholder={t("auth.enterLastName")}
              />
            </div>
          </div>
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
              value={formData.username}
              onChange={(e) => handleChange("username", e.target.value)}
              required
              className={`bg-input ${isRTL ? "text-right" : "text-left"} ${
                isRTL ? "placeholder:text-right" : "placeholder:text-left"
              }`}
              placeholder={t("auth.enterUsername")}
            />
          </div>
          <div className="space-y-2">
            <Label
              htmlFor="username"
              className={isRTL ? "text-right block" : "text-left block"}
            >
              {t("auth.username")}
            </Label>
            <Input
              id="username"
              type="username"
              value={formData.username}
              onChange={(e) => handleChange("username", e.target.value)}
              required
              className={`bg-input ${isRTL ? "text-right" : "text-left"} ${
                isRTL ? "placeholder:text-right" : "placeholder:text-left"
              }`}
              placeholder={t("auth.enterEmail")}
            />
          </div>
          <div className="space-y-2">
            <Label
              htmlFor="phone"
              className={isRTL ? "text-right block" : "text-left block"}
            >
              {t("auth.phone")}
            </Label>
            <Input
              id="phone"
              type="tel"
              value={formData.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
              required
              className={`bg-input ${isRTL ? "text-right" : "text-left"} ${
                isRTL ? "placeholder:text-right" : "placeholder:text-left"
              }`}
              placeholder={t("auth.enterPhone")}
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
              value={formData.password}
              onChange={(e) => handleChange("password", e.target.value)}
              required
              className={`bg-input ${isRTL ? "text-right" : "text-left"} ${
                isRTL ? "placeholder:text-right" : "placeholder:text-left"
              }`}
              placeholder={t("auth.enterPassword")}
            />
          </div>
          <div className="space-y-2">
            <Label
              htmlFor="confirmPassword"
              className={isRTL ? "text-right block" : "text-left block"}
            >
              {t("auth.confirmPassword")}
            </Label>
            <Input
              id="confirmPassword"
              type="confirmPassword"
              value={formData.confirmPassword}
              onChange={(e) => handleChange("confirmPassword", e.target.value)}
              required
              className={`bg-input ${isRTL ? "text-right" : "text-left"} ${
                isRTL ? "placeholder:text-right" : "placeholder:text-left"
              }`}
              placeholder={t("auth.confirmPassword")}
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
            {loading ? t("auth.creatingAccount") : t("auth.signup")}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
