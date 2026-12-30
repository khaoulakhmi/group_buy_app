import { useState } from "react";
import { TextInput as NativeTextInput, View } from "react-native";

import { AppText } from "../text/AppText";
import { colors } from "@/theme";

import { styles, getInputBorderColor } from "./AppInput.styles";

import type { PhoneInputProps } from "./AppInput.types";
import { normalizePhoneInput } from "./input.utils";
import { InputIcon } from "./InputIcon";

export function PhoneInput({
  label,
  value,
  onChangeText,
  placeholder = "555 123 456",
  countryCode = "+213",
  error,
  disabled = false,
  autoFocus = false,

  endIcon,
  onEndIconPress,
  endIconAccessibilityLabel,
}: PhoneInputProps) {
  const [focused, setFocused] = useState(false);

  function handleChange(text: string) {
    onChangeText(normalizePhoneInput(text));
  }

  return (
    <View
      style={[
        styles.container,
        styles.phoneContainer,
        {
          borderColor: getInputBorderColor(focused, error, disabled),
        },
        disabled && styles.disabled,
      ]}
    >
      <View style={styles.phonePrefix}>
        <AppText variant="body">🇩🇿</AppText>

        <AppText variant="label">{countryCode}</AppText>
      </View>

      <NativeTextInput
        value={value}
        onChangeText={handleChange}
        placeholder={placeholder}
        placeholderTextColor={colors.inkMuted}
        keyboardType="phone-pad" // Add this
        autoComplete="tel-national"
        autoCorrect={false} // Add this
        editable={!disabled}
        autoFocus={autoFocus}
        onFocus={() => setFocused(true)} // Add this
        onBlur={() => setFocused(false)}
        underlineColorAndroid="transparent"
        accessibilityLabel={`${label} ${countryCode}`}
        accessibilityHint={error}
        accessibilityState={{ disabled }}
        style={[
          styles.input,
          styles.phoneInput,
          styles.flexInput, // Add this
          disabled && styles.disabledText,
        ]}
      />
      {endIcon && (
        <InputIcon
          name={endIcon}
          onPress={onEndIconPress}
          accessibilityLabel={endIconAccessibilityLabel}
          disabled={disabled}
        />
      )}
    </View>
  );
}
