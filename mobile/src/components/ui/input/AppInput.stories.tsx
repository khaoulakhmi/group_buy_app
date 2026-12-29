import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { View } from "react-native";
import { fn } from "storybook/test";

import { colors, spacing } from "@/theme";

import { AppInput } from "./AppInput";
import type { AppInputProps } from "./AppInput.types";

function InputPreview(props: AppInputProps) {
  const [value, setValue] = useState(props.value);

  return (
    <AppInput
      {...props}
      value={value}
      onChangeText={(text) => {
        setValue(text);
        props.onChangeText(text);
      }}
    />
  );
}

const meta: Meta<typeof AppInput> = {
  title: "UI/AppInput",
  component: AppInput,

  decorators: [
    (Story) => (
      <View
        style={{
          padding: spacing[4],
          backgroundColor: colors.surface,
        }}
      >
        <Story />
      </View>
    ),
  ],

  render: (args) => (
    <InputPreview
      key={`${args.variant}-${args.value}`}
      {...args}
    />
  ),
};

export default meta;

type Story = StoryObj<typeof AppInput>;

export const Text: Story = {
  args: {
    variant: "text",
    label: "الاسم الكامل",
    placeholder: "أدخل اسمك الكامل",
    value: "",
    onChangeText: fn(),
  },
};

export const Phone: Story = {
  args: {
    variant: "phone",
    label: "رقم الهاتف",
    countryCode: "+213",
    value: "",
    onChangeText: fn(),
  },
};

export const Otp: Story = {
  args: {
    variant: "otp",
    label: "رمز التحقق",
    length: 6,
    value: "",
    onChangeText: fn(),
  },
};

export const Email: Story = {
  args: {
    variant: "email",
    label: "Email",
    placeholder: "example@email.com",
    value: "",
    onChangeText: fn(),
  },
  parameters: {
    locale: "en",
  },
};

export const Password: Story = {
  args: {
    variant: "password",
    label: "Mot de passe",
    placeholder: "Mot de passe",
    value: "",
    onChangeText: fn(),
  },
  parameters: {
    locale: "fr",
  },
};

export const Error: Story = {
  args: {
    variant: "phone",
    label: "رقم الهاتف",
    value: "12345",
    error: "رقم الهاتف غير صالح",
    onChangeText: fn(),
  },
};

export const Disabled: Story = {
  args: {
    variant: "phone",
    label: "رقم الهاتف",
    value: "551234567",
    disabled: true,
    onChangeText: fn(),
  },
};

export const WithHelperText: Story = {
  args: {
    variant: "phone",
    label: "رقم الهاتف",
    value: "",
    helperText: "سنرسل لك رمز التحقق عبر SMS",
    onChangeText: fn(),
  },
};

export const PhoneFrench: Story = {
  args: {
    variant: "phone",
    label: "Numéro de téléphone",
    value: "",
    onChangeText: fn(),
  },
  parameters: {
    locale: "fr",
  },
};