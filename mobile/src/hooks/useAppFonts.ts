import { useFonts } from "expo-font";

import {
  IBMPlexSansArabic_400Regular,
  IBMPlexSansArabic_500Medium,
  IBMPlexSansArabic_600SemiBold,
  IBMPlexSansArabic_700Bold,
} from "@expo-google-fonts/ibm-plex-sans-arabic";

import { fontFamily } from "@/theme";

export function useAppFonts() {
  return useFonts({
    [fontFamily.regular]: IBMPlexSansArabic_400Regular,
    [fontFamily.medium]: IBMPlexSansArabic_500Medium,
    [fontFamily.semiBold]: IBMPlexSansArabic_600SemiBold,
    [fontFamily.bold]: IBMPlexSansArabic_700Bold,
  });
}