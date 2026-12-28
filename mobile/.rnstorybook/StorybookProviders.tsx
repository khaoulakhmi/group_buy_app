import { useEffect, type PropsWithChildren } from "react";
import { ActivityIndicator, View } from "react-native";
import { useTranslation } from "react-i18next";

import "@/i18n";

import type { SupportedLanguage } from "@/i18n";
import { useAppFonts } from "@/hooks/useAppFonts";
import { colors, spacing } from "@/theme";

type StorybookProvidersProps = PropsWithChildren<{
  locale?: SupportedLanguage;
}>;

export function StorybookProviders({
  children,
  locale = "ar",
}: StorybookProvidersProps) {
  const [fontsLoaded, fontError] = useAppFonts();
  const { i18n } = useTranslation();

  useEffect(() => {
    if (i18n.resolvedLanguage !== locale) {
      void i18n.changeLanguage(locale);
    }
  }, [i18n, locale]);

  if (fontError) {
    throw fontError;
  }

  if (!fontsLoaded || i18n.resolvedLanguage !== locale) {
    return <ActivityIndicator color={colors.inverse} />;
  }

  return (
    <View
      style={{
        flex: 1,
        padding: spacing[4],
        backgroundColor: colors.surface,
        direction: locale === "ar" ? "rtl" : "ltr",
      }}
    >
      {children}
    </View>
  );
}