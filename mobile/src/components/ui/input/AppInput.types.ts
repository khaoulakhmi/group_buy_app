import type {
  StyleProp,
  ViewStyle,
} from "react-native";

import type { IconName } from "../icon/AppIcon";

export type BaseInputProps = {
  label: string;
  value: string;
  onChangeText: (value: string) => void;

  error?: string;
  helperText?: string;

  disabled?: boolean;
  autoFocus?: boolean;

  style?: StyleProp<ViewStyle>;
};

type StartIconProps = {
  startIcon?: IconName;
  onStartIconPress?: () => void;
  startIconAccessibilityLabel?: string;
};

type EndIconProps = {
  endIcon?: IconName;
  onEndIconPress?: () => void;
  endIconAccessibilityLabel?: string;
};

export type TextInputProps = BaseInputProps &
  StartIconProps &
  EndIconProps & {
    variant?: "text" | "email" | "password";

    placeholder?: string;
    maxLength?: number;
  };

export type PhoneInputProps = BaseInputProps &
  EndIconProps & {
    variant: "phone";

    placeholder?: string;
    countryCode?: "+213";
  };

export type OtpInputProps = BaseInputProps & {
  variant: "otp";

  length?: 4 | 5 | 6;
};

export type AppInputProps =
  | TextInputProps
  | PhoneInputProps
  | OtpInputProps;