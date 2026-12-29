import type { ReactNode } from "react";
import { View } from "react-native";
import { useTranslation } from "react-i18next";

import { AppText } from "../text/AppText";

import { styles } from "./AppInput.styles";
import type { BaseInputProps } from "./AppInput.types";

type InputFieldProps = Pick<
  BaseInputProps,
  "label" | "error" | "helperText" | "style"
> & {
  children: ReactNode;
};

export function InputField({
  label,
  error,
  helperText,
  style,
  children,
}: InputFieldProps) {
  const { i18n } = useTranslation();

  const textAlign =
    i18n.dir() === "rtl" ? "right" : "left";

  return (
    <View style={[styles.field, style]}>
      <AppText
        variant="label"
        style={{ textAlign }}
      >
        {label}
      </AppText>

      {children}

      {error ? (
        <AppText
          variant="caption"
          color="dangerInk"
          accessibilityLiveRegion="polite"
          style={{ textAlign }}
        >
          {error}
        </AppText>
      ) : helperText ? (
        <AppText
          variant="caption"
          color="inkMuted"
          style={{ textAlign }}
        >
          {helperText}
        </AppText>
      ) : null}
    </View>
  );
}