import { useEffect } from "react";

import {
  LocaleProvider,
  Stack,
} from "expo-router";

import * as SplashScreen from "expo-splash-screen";

import { QueryClientProvider } from "@tanstack/react-query";

import { useTranslation } from "react-i18next";

import { useAppFonts } from "@/hooks/useAppFonts";

import { queryClient } from "@/lib/queryClient";

import { colors } from "@/theme";

import "@/i18n";

void SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded, fontError] = useAppFonts();

  const { i18n } = useTranslation();

  const direction = i18n.dir();

  useEffect(() => {
    if (fontsLoaded || fontError) {
      void SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  if (fontError) {
    throw fontError;
  }

  if (!fontsLoaded) {
    return null;
  }

  return (
    <QueryClientProvider client={queryClient}>
      <LocaleProvider direction={direction}>
        <Stack
          screenOptions={{
            headerShown: false,

            contentStyle: {
              backgroundColor: colors.surface,
              direction,
            },
          }}
        />
      </LocaleProvider>
    </QueryClientProvider>
  );
}