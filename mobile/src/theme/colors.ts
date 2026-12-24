export const colors = {
  // Brand
  brand: "#F5B800",
  onBrand: "#15171C",
  brandSoft: "#FFF4CC",
  brandInk: "#6B5000",

  // Inverse colors
  inverse: "#15171C",
  onInverse: "#FFFFFF",

  // Text
  ink: "#15171C",
  inkSoft: "#3F4450",
  inkMuted: "#5B616E",

  // Backgrounds
  surface: "#FFFFFF",
  surfaceSunken: "#F5F6F8",

  // Borders
  line: "#E6E7EB",
  lineStrong: "#D5D8DE",
  track: "#E2E4E9",

  // Information
  info: "#1D5FD1",
  infoSoft: "#E7EEFC",
  infoInk: "#1D4FB0",

  // Success
  success: "#13804A",
  successSoft: "#E8F5EE",
  successInk: "#0E5E36",

  // Errors
  dangerSoft: "#FBE9EA",
  dangerInk: "#A1272B",

  // Neutral
  neutralSoft: "#ECEDF0",
  neutralInk: "#3F4450",

  // Video feed
  feedBg: "#0B0C0F",
  feedSurface: "#1A1C22",
  feedInk: "#FFFFFF",
  feedMuted: "#B8BCC6",
  feedAccent: "#FFD24D",
} as const;

export type ColorToken = keyof typeof colors;