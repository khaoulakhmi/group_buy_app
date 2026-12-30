import { Alert, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { router } from "expo-router";
import { useTranslation } from "react-i18next";

import { WelcomeScreen } from "@/features/auth/screens/WelcomeScreen";
import { colors } from "@/theme";

import {
  supportedLanguages,
  type SupportedLanguage,
} from "@/i18n";

const languageNames: Record<SupportedLanguage, string> = {
  ar: "العربية",
  fr: "Français",
  en: "English",
};

export default function IndexScreen() {
  const { t, i18n } = useTranslation();

  function handleStart() {
    router.push("/auth/login");
  }

  function handleBrowse() {
    router.push("/public/feed");
  }

  function handleLanguagePress() {
    Alert.alert(
      t("welcome.selectLanguage"),
      undefined,

      supportedLanguages.map((language) => ({
        text: languageNames[language],

        onPress: () => {
          void i18n.changeLanguage(language);
        },
      })),

      {
        cancelable: true,
      }
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />

      <WelcomeScreen
        onStart={handleStart}
        onBrowse={handleBrowse}
        onLanguagePress={handleLanguagePress}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.feedBg,
  },
});