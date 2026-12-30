import {
  Pressable,
  StyleSheet,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from "react-native";

import {
  AppIcon,
  type IconName,
} from "../icon/AppIcon";

import {
  getButtonColors,
  type ButtonVariant,
  type ButtonTone,
} from "../button/button.colors";

import {
  radius,
  layout,
  type ColorToken,
} from "@/theme";

export type AppIconButtonProps = {
  name: IconName;

  accessibilityLabel: string;

  onPress: NonNullable<PressableProps["onPress"]>;

  variant?: ButtonVariant;
  tone?: ButtonTone;

  size?: "default" | "compact";
  shape?: "rounded" | "circle";

  iconSize?: number;
  color?: ColorToken;

  disabled?: boolean;

  style?: StyleProp<ViewStyle>;
};

export function AppIconButton({
  name,
  accessibilityLabel,
  onPress,

  variant = "ghost",
  tone = "light",

  size = "default",
  shape = "rounded",

  iconSize = 22,
  color,

  disabled = false,
  style,
}: AppIconButtonProps) {
  const buttonColors = getButtonColors(variant, tone);

  const dimension =
    size === "compact"
      ? layout.minTouchTarget
      : 48;

  const iconColor: ColorToken = disabled
    ? tone === "dark"
      ? "feedMuted"
      : "inkMuted"
    : color ?? buttonColors.text;

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}

      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled }}

      style={({ pressed }) => [
        styles.button,

        {
          width: dimension,
          height: dimension,

          borderRadius:
            shape === "circle"
              ? radius.pill
              : radius.lg,

          backgroundColor: buttonColors.background,
          borderColor: buttonColors.border,

          opacity: disabled
            ? 0.5
            : pressed
              ? 0.7
              : 1,
        },

        style,
      ]}
    >
      <AppIcon
        name={name}
        size={iconSize}
        color={iconColor}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
  },
});