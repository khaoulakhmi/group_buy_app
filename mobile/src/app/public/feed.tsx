import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useTranslation } from "react-i18next";

import { AppButton, AppText } from "@/components/ui";
import { colors, layout, spacing } from "@/theme";

export default function PublicFeedRoute() {
  const { t } = useTranslation();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />

      <AppText variant="titleLg">
        {t("welcome.feedTitle")}
      </AppText>

      <AppText color="inkMuted">
        {t("welcome.comingSoon")}
      </AppText>

      <AppButton
        label={t("common.back")}
        variant="outline"
        onPress={() => {
          if (router.canGoBack()) {
            router.back();
          } else {
            router.replace("/");
          }
        }}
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