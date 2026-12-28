import { View, Pressable } from "react-native";
import { useTranslation } from "react-i18next";

import { AppText } from "@/components/ui/text/AppText";
import { colors, spacing, radius } from "@/theme";

export default function IndexScreen() {
  const { t, i18n } = useTranslation();

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        padding: spacing[4],
        gap: spacing[4],
      }}
    >
      <AppText variant="display">
        {t("auth.welcome")}
      </AppText>

      <AppText variant="body">
        {t("auth.slogan")}
      </AppText>

      {["ar", "fr", "en"].map((language) => (
        <Pressable
          key={language}
          onPress={() => {
            void i18n.changeLanguage(language);
          }}
          style={{
            padding: spacing[3],
            backgroundColor:
              i18n.resolvedLanguage === language
                ? colors.brandSoft
                : colors.surfaceSunken,
            borderRadius: radius.md,
          }}
        >
          <AppText style={{ textAlign: "center" }}>
            {language.toUpperCase()}
          </AppText>
        </Pressable>
      ))}
    </View>
  );
}