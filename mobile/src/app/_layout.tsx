import { useEffect } from "react";
import { LocaleProvider, Stack } from "expo-router";
import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";

import {
  IBMPlexSansArabic_400Regular,
  IBMPlexSansArabic_500Medium,
  IBMPlexSansArabic_600SemiBold,
  IBMPlexSansArabic_700Bold,
} from "@expo-google-fonts/ibm-plex-sans-arabic";

import { colors, fontFamily } from "@/theme";
import "@/i18n";
import { useTranslation } from "react-i18next";

void SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    [fontFamily.regular]: IBMPlexSansArabic_400Regular,
    [fontFamily.medium]: IBMPlexSansArabic_500Medium,
    [fontFamily.semiBold]: IBMPlexSansArabic_600SemiBold,
    [fontFamily.bold]: IBMPlexSansArabic_700Bold,
  });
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
);
}
