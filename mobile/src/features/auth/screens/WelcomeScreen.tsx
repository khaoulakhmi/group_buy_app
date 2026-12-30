import { ScrollView, StyleSheet, View } from "react-native";
import { useTranslation } from "react-i18next";

import { AppButton, AppText } from "@/components/ui";

import { WelcomeHeader } from "../components/WelcomeHeader";
import { WelcomeHero } from "../components/WelcomeHero";
import { WelcomeStep } from "../components/WelcomeStep";

import { colors, spacing, layout } from "@/theme";

type WelcomeScreenProps = {
  onStart: () => void;
  onBrowse: () => void;
  onLanguagePress: () => void;
};

export function WelcomeScreen({
  onStart,
  onBrowse,
  onLanguagePress,
}: WelcomeScreenProps) {
  const { t, i18n } = useTranslation();

  const textAlign =
    i18n.dir() === "rtl" ? "right" : "left";

  const steps = [
    t("welcome.step1"),
    t("welcome.step2"),
    t("welcome.step3"),
  ];

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}

      <WelcomeHeader
        brandName={t("welcome.brandName")}
        languageLabel={t("welcome.languageName")}
        onLanguagePress={onLanguagePress}
      />

      {/* Hero */}

      <View style={styles.hero}>
        <WelcomeHero
          label={t("welcome.allShops")}
          placeholderLabel={t("welcome.productImage")}
            firstImage={require("@/assets/images/img.jpg")}
            secondImage={require("@/assets/images/img2.jpg")}
        />
      </View>

      {/* Introduction */}

      <View style={styles.introduction}>
        <AppText
          variant="display"
          color="feedInk"
          style={{ textAlign }}
        >
          {t("welcome.title")}
        </AppText>

        <AppText
          variant="body"
          color="feedMuted"
          style={{ textAlign }}
        >
          {t("welcome.description")}
        </AppText>
      </View>

      {/* How it works */}

      <View style={styles.steps}>
        {steps.map((description, index) => (
          <WelcomeStep
            key={index}
            number={index + 1}
            description={description}
          />
        ))}
      </View>

      {/* Actions */}

      <View style={styles.actions}>
        <AppButton
          label={t("welcome.start")}
          variant="brand"
          tone="dark"
          onPress={onStart}
        />

        <AppButton
          label={t("welcome.browseAsGuest")}
          variant="ghost"
          tone="dark"
          onPress={onBrowse}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.feedBg,
  },

  content: {
    flexGrow: 1,
    width: "100%",
    maxWidth: 480,
    alignSelf: "center",
    padding: layout.screenPadding,
    gap: spacing[6],
  },

  hero: {
    marginTop: spacing[4],
  },

  introduction: {
    gap: spacing[3],
  },

  steps: {
    gap: spacing[3],
  },

  actions: {
    marginTop: "auto",
    paddingTop: spacing[5],
    gap: spacing[2],
  },
});