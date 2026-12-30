import { colors, type ColorToken } from "@/theme";

export type ButtonVariant =
  | "primary"
  | "brand"
  | "outline"
  | "ghost";

export type ButtonTone = "light" | "dark";

export function getButtonColors(
  variant: ButtonVariant,
  tone: ButtonTone,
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
        background: dark
          ? colors.surface
          : colors.inverse,

        border: "transparent",

        text: dark
          ? "ink"
          : "onInverse",
      };
  }
}