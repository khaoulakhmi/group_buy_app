import { View } from "react-native";

import {
  AppIcon,
  type IconName,
} from "../icon/AppIcon";

import { AppIconButton } from "../icon-button/AppIconButton";

import type { ColorToken } from "@/theme";

import { styles } from "./AppInput.styles";

type InputIconProps = {
  name: IconName;
  color?: ColorToken;
  onPress?: () => void;
  accessibilityLabel?: string;
  disabled?: boolean;
};

export function InputIcon({
  name,
  color = "inkMuted",
  onPress,
  accessibilityLabel,
  disabled = false,
}: InputIconProps) {
  if (onPress) {
    return (
      <AppIconButton
        name={name}
        onPress={onPress}
        accessibilityLabel={accessibilityLabel ?? name}
        variant="ghost"
        size="compact"
        iconSize={20}
        color={color}
        disabled={disabled}
      />
    );
  }

  return (
    <View
      style={styles.iconContainer}
      accessible={false}
    >
      <AppIcon
        name={name}
        size={20}
        color={disabled ? "inkMuted" : color}
      />
    </View>
  );
}