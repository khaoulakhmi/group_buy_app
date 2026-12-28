import { StyleSheet, View } from "react-native";

import {
  AppText,
  AppIcon,
  AppButton,
} from "@/components/ui";

import { colors, spacing, radius } from "@/theme";

type WelcomeHeaderProps = {
  brandName: string;
  languageLabel: string;
  onLanguagePress: () => void;
};

export function WelcomeHeader({
  brandName,
  languageLabel,
  onLanguagePress,
}: WelcomeHeaderProps) {
  return (
    <View style={styles.container}>
      <View style={styles.brand}>
        <View style={styles.logo}>
          <AppIcon
            name="shopping-bag"
            color="onBrand"
          />
        </View>

        <AppText variant="titleLg" color="feedInk">
          {brandName}
        </AppText>
      </View>

      <AppButton
        label={languageLabel}
        onPress={onLanguagePress}
        variant="outline"
        tone="dark"
        size="compact"
        fullWidth={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing[3],
  },

  brand: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[2],
    flexShrink: 1,
  },

  logo: {
    width: 44,
    height: 44,
    backgroundColor: colors.brand,
    borderRadius: radius.lg,
    alignItems: "center",
    justifyContent: "center",
  },
});