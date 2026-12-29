import { useState } from "react";
import {
  Platform,
  TextInput as NativeTextInput,
  View,
} from "react-native";

import { AppText } from "../text/AppText";
import { colors } from "@/theme";

import {
  styles,
  getInputBorderColor,
} from "./AppInput.styles";

import type { OtpInputProps } from "./AppInput.types";
import { digitsOnly } from "./input.utils";

export function OtpInput({
  label,
  value,
  onChangeText,
  length = 6,
  error,
  disabled = false,
  autoFocus = false,
}: OtpInputProps) {
  const [focused, setFocused] = useState(false);

  function handleChange(text: string) {
    const code = digitsOnly(text).slice(0, length);

    onChangeText(code);
  }

  return (
    <View style={styles.otpContainer}>
      <View
        style={styles.otpRow}
        pointerEvents="none"
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
      >
        {Array.from({ length }, (_, index) => {
          const digit = value[index] ?? "";

          const isActive =
            focused &&
            index === Math.min(value.length, length - 1);

          return (
            <View
              key={index}
              style={[
                styles.otpCell,
                {
                  borderColor: getInputBorderColor(
                    isActive,
                    error,
                    disabled,
                  ),
                },
                disabled && styles.disabled,
              ]}
            >
              <AppText
                variant="titleLg"
                color={digit ? "ink" : "inkMuted"}
              >
                {digit || "–"}
              </AppText>
            </View>
          );
        })}
      </View>

      <NativeTextInput
        value={value}
        onChangeText={handleChange}

        keyboardType="number-pad"

        autoComplete={
          Platform.OS === "android"
            ? "sms-otp"
            : "one-time-code"
        }

        autoCorrect={false}
        autoCapitalize="none"
        editable={!disabled}
        autoFocus={autoFocus}

        caretHidden
        underlineColorAndroid="transparent"
        selectionColor={colors.brandSoft}

        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}

        accessibilityLabel={label}
        accessibilityHint={error}
        accessibilityState={{ disabled }}

        style={styles.otpNativeInput}
      />
    </View>
  );
}