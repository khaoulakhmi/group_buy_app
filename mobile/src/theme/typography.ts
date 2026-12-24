import type { TextStyle } from "react-native";

export const fontFamily = {
  regular: "PlexArabicRegular",
  medium: "PlexArabicMedium",
  semiBold: "PlexArabicSemiBold",
  bold: "PlexArabicBold",
} as const;

export const typography = {
  display: {
    fontFamily: fontFamily.bold,
    fontSize: 30,
    lineHeight: 40,
  },

  titleLg: {
    fontFamily: fontFamily.bold,
    fontSize: 22,
    lineHeight: 30,
  },

  priceLg: {
    fontFamily: fontFamily.bold,
    fontSize: 26,
    lineHeight: 30,
  },

  title: {
    fontFamily: fontFamily.bold,
    fontSize: 17,
    lineHeight: 26,
  },

  body: {
    fontFamily: fontFamily.regular,
    fontSize: 15,
    lineHeight: 24,
  },

  label: {
    fontFamily: fontFamily.semiBold,
    fontSize: 13,
    lineHeight: 20,
  },

  bodySm: {
    fontFamily: fontFamily.regular,
    fontSize: 13,
    lineHeight: 20,
  },

  caption: {
    fontFamily: fontFamily.regular,
    fontSize: 12,
    lineHeight: 18,
  },

  micro: {
    fontFamily: fontFamily.medium,
    fontSize: 11,
    lineHeight: 16,
  },
} satisfies Record<string, TextStyle>;

export type TypographyVariant = keyof typeof typography;