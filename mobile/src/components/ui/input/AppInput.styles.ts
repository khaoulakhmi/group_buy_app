import { StyleSheet } from "react-native";

import { colors, spacing, radius, layout, typography } from "@/theme";

export const styles = StyleSheet.create({
  field: {
    width: "100%",
    gap: spacing[2],
  },

  container: {
    minHeight: 52,
    borderWidth: 1,
    borderColor: colors.lineStrong,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
  },

  input: {
    ...typography.body,
    color: colors.ink,
    minHeight: 52,
    paddingHorizontal: spacing[3],
    paddingVertical: spacing[2],
  },

  disabled: {
    backgroundColor: colors.surfaceSunken,
  },

  disabledText: {
    color: colors.inkMuted,
  },

  phoneContainer: {
    flexDirection: "row",
    alignItems: "center",
    direction: "ltr",
  },

  phonePrefix: {
    paddingHorizontal: spacing[3],
    borderRightWidth: 1,
    borderRightColor: colors.lineStrong,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[2],
  },

  phoneInput: {
    flex: 1,
    textAlign: "left",
    writingDirection: "ltr",
  },

  otpContainer: {
    position: "relative",
    direction: "ltr",
  },

  otpRow: {
    flexDirection: "row",
    gap: spacing[2],
  },

  otpCell: {
    flex: 1,
    minHeight: 56,
    borderWidth: 1,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },

  otpNativeInput: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    opacity: 0.01,
    color: "transparent",
    backgroundColor: "transparent",
    textAlign: "left",
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    direction: "ltr",
  },

  inputRowRtl: {
    flexDirection: "row-reverse",
  },

  flexInput: {
    flex: 1,
    minWidth: 0,
  },

  iconContainer: {
    width: layout.minTouchTarget,
    minHeight: layout.minTouchTarget,
    alignItems: "center",
    justifyContent: "center",
  },

  iconPressed: {
    opacity: 0.6,
  },
});

export function getInputBorderColor(
  focused: boolean,
  error?: string,
  disabled?: boolean,
) {
  if (disabled) return colors.line;

  if (error) return colors.dangerInk;

  if (focused) return colors.brand;

  return colors.lineStrong;
}
