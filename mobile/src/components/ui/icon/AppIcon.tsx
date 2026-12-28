import Feather from "@expo/vector-icons/Feather";
import type { ComponentProps } from "react";

import { colors, type ColorToken } from "@/theme";

export type IconName =
  ComponentProps<typeof Feather>["name"];

type AppIconProps = {
  name: IconName;
  size?: number;
  color?: ColorToken;
};

export function AppIcon({
  name,
  size = 24,
  color = "ink",
}: AppIconProps) {
  return (
    <Feather
      name={name}
      size={size}
      color={colors[color]}
      accessible={false}
    />
  );
}