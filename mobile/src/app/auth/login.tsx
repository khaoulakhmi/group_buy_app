import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useTranslation } from "react-i18next";

import { AppButton, AppText } from "@/components/ui";
import { colors, layout, spacing } from "@/theme";

export default function LoginRoute() {
  const { t } = useTranslation();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />

      <AppText variant="titleLg">
        {t("auth.login")}
      </AppText>

      <AppText color="inkMuted">
        {t("welcome.comingSoon")}
      </AppText>

      <AppButton
        label={t("common.back")}
        onPress={() => {
          if (router.canGoBack()) {
            router.back();
          } else {
            router.replace("/");
          }
        }}
        variant="outline"
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
    justifyContent: "center",
    padding: layout.screenPadding,
    gap: spacing[4],
  },
});