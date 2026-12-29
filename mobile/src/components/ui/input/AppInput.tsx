import type { AppInputProps } from "./AppInput.types";

import { InputField } from "./InputField";
import { TextInput } from "./TextInput";
import { PhoneInput } from "./PhoneInput";
import { OtpInput } from "./OtpInput";

export function AppInput(props: AppInputProps) {
  function renderInput() {
    switch (props.variant) {
      case "phone":
        return <PhoneInput {...props} />;

      case "otp":
        return <OtpInput {...props} />;

      default:
        return <TextInput {...props} />;
    }
  }

  return (
    <InputField
      label={props.label}
      error={props.error}
      helperText={props.helperText}
      style={props.style}
    >
      {renderInput()}
    </InputField>
  );
}