import {
  Pressable,
  ActivityIndicator,
  StyleSheet,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from "react-native";

import { AppText } from "../text/AppText";
import {
  colors,
  radius,
  spacing,
  layout,
  type ColorToken,
} from "@/theme";

export type ButtonVariant =
  | "primary"
  | "brand"
  | "outline"
  | "ghost";

type ButtonTone = "light" | "dark";

type AppButtonProps = {
  label: string;
  onPress: NonNullable<PressableProps["onPress"]>;
  variant?: ButtonVariant;
  tone?: ButtonTone;
  size?: "default" | "compact";
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  style?: StyleProp<ViewStyle>;
};

function getButtonColors(
  variant: ButtonVariant,
  tone: ButtonTone
): {
  background: string;
  border: string;
  text: ColorToken;
} {
  const dark = tone === "dark";

  switch (variant) {
    case "brand":
      return {
        background: colors.brand,
        border: colors.brand,
        text: "onBrand",
      };

    case "outline":
      return {
        background: "transparent",
        border: dark ? colors.inkSoft : colors.lineStrong,
        text: dark ? "feedInk" : "ink",
      };

    case "ghost":
      return {
        background: "transparent",
        border: "transparent",
        text: dark ? "feedMuted" : "inkSoft",
      };

    default:
      return {
        background: dark ? colors.surface : colors.inverse,
        border: "transparent",
        text: dark ? "ink" : "onInverse",
      };
  }
}

export function AppButton({
  label,
  onPress,
  variant = "primary",
  tone = "light",
  size = "default",
  disabled = false,
  loading = false,
  fullWidth = true,
  style,
}: AppButtonProps) {
  const buttonColors = getButtonColors(variant, tone);

  const isDisabled = disabled || loading;

  const textColor: ColorToken = disabled
    ? tone === "dark"
      ? "feedMuted"
      : "inkMuted"
    : buttonColors.text;

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{
        disabled: isDisabled,
        busy: loading,
      }}
      style={({ pressed }) => [
        styles.button,

        {
          minHeight:
            size === "compact"
              ? layout.minTouchTarget
              : 52,

          alignSelf: fullWidth ? "stretch" : "flex-start",

          backgroundColor: disabled
            ? tone === "dark"
              ? colors.feedSurface
              : colors.track
            : buttonColors.background,

          borderColor: disabled
            ? "transparent"
            : buttonColors.border,

          opacity: pressed && !isDisabled ? 0.8 : 1,
        },

        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={colors[textColor]} />
      ) : (
        <AppText
          variant="label"
          color={textColor}
          style={styles.label}
        >
          {label}
        </AppText>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: spacing[4],
    paddingVertical: spacing[3],
    borderRadius: radius.lg,
    borderWidth: 1,
  },

  label: {
    textAlign: "center",
  },
});