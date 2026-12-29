import type {
  StyleProp,
  ViewStyle,
} from "react-native";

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

export type TextInputProps = BaseInputProps & {
  variant?: "text" | "email" | "password";

  placeholder?: string;
  maxLength?: number;
};

export type PhoneInputProps = BaseInputProps & {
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