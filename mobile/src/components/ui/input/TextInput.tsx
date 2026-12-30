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
import { InputIcon } from "./InputIcon";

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

  startIcon,
  endIcon,

  onStartIconPress,
  onEndIconPress,

  startIconAccessibilityLabel,
  endIconAccessibilityLabel,
}: TextInputProps) {
  const [focused, setFocused] = useState(false);

  const [passwordVisible, setPasswordVisible] =
    useState(false);

  const { t, i18n } = useTranslation();

  const isEmail = variant === "email";
  const isPassword = variant === "password";
  const isRtl = i18n.dir() === "rtl";

  const showPasswordToggle =
    isPassword && !endIcon;

  return (
    <View
      style={[
        styles.container,
        styles.inputRow,
        isRtl && styles.inputRowRtl,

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
      {startIcon && (
        <InputIcon
          name={startIcon}
          onPress={onStartIconPress}
          accessibilityLabel={
            startIconAccessibilityLabel
          }
          disabled={disabled}
        />
      )}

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

        secureTextEntry={
          isPassword && !passwordVisible
        }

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
          styles.flexInput,

          {
            textAlign:
              isRtl && !isEmail && !isPassword
                ? "right"
                : "left",
          },

          disabled && styles.disabledText,
        ]}
      />

      {showPasswordToggle ? (
        <InputIcon
          name={
            passwordVisible ? "eye-off" : "eye"
          }
          onPress={() =>
            setPasswordVisible((previous) => !previous)
          }
          accessibilityLabel={t(
            passwordVisible
              ? "common.hidePassword"
              : "common.showPassword",
          )}
          disabled={disabled}
        />
      ) : endIcon ? (
        <InputIcon
          name={endIcon}
          onPress={onEndIconPress}
          accessibilityLabel={
            endIconAccessibilityLabel
          }
          disabled={disabled}
        />
      ) : null}
    </View>
  );
}