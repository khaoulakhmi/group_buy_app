import { useState } from "react";
import {
  TextInput as NativeTextInput,
  View,
} from "react-native";
import { useTranslation } from "react-i18next";

import { colors } from "@/theme";

import {
  styles,
  getInputBorderColor,
} from "./AppInput.styles";

import type { TextInputProps } from "./AppInput.types";

export function TextInput({
  variant = "text",
  label,
  value,
  onChangeText,
  placeholder,
  error,
  disabled = false,
  autoFocus = false,
  maxLength,
}: TextInputProps) {
  const [focused, setFocused] = useState(false);

  const { i18n } = useTranslation();

  const isEmail = variant === "email";
  const isPassword = variant === "password";
  const isRtl = i18n.dir() === "rtl";

  return (
    <View
      style={[
        styles.container,
        {
          borderColor: getInputBorderColor(
            focused,
            error,
            disabled,
          ),
        },
        disabled && styles.disabled,
      ]}
    >
      <NativeTextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.inkMuted}
        editable={!disabled}
        autoFocus={autoFocus}
        maxLength={maxLength}

        keyboardType={
          isEmail ? "email-address" : "default"
        }

        secureTextEntry={isPassword}

        autoCapitalize={
          variant === "text" ? "sentences" : "none"
        }

        autoCorrect={variant === "text"}

        autoComplete={
          isEmail
            ? "email"
            : isPassword
              ? "current-password"
              : undefined
        }

        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}

        accessibilityLabel={label}
        accessibilityHint={error}
        accessibilityState={{ disabled }}

        underlineColorAndroid="transparent"

        style={[
          styles.input,
          {
            textAlign:
              isRtl && !isEmail && !isPassword
                ? "right"
                : "left",
          },
          disabled && styles.disabledText,
        ]}
      />
    </View>
  );
}