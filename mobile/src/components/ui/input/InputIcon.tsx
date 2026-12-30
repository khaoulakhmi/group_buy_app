import { Pressable, View } from "react-native";

import {
  AppIcon,
  type IconName,
} from "../icon/AppIcon";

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
  const icon = (
    <AppIcon
      name={name}
      size={20}
      color={disabled ? "inkMuted" : color}
    />
  );

  if (!onPress) {
    return (
      <View
        style={styles.iconContainer}
        accessible={false}
      >
        {icon}
      </View>
    );
  }

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? name}
      accessibilityState={{ disabled }}
      style={({ pressed }) => [
        styles.iconContainer,
        pressed && styles.iconPressed,
      ]}
    >
      {icon}
    </Pressable>
  );
}