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

export const EmailWithIcon: Story = {
  args: {
    variant: "email",
    label: "Email",
    placeholder: "example@email.com",
    value: "",
    startIcon: "mail",
    onChangeText: fn(),
  },

  parameters: {
    locale: "en",
  },
};

export const PasswordWithIcon: Story = {
  args: {
    variant: "password",
    label: "Mot de passe",
    value: "example123",
    placeholder: "Mot de passe",
    startIcon: "lock",
    onChangeText: fn(),
  },

  parameters: {
    locale: "fr",
  },
};

export const PhoneWithIcon: Story = {
  args: {
    variant: "phone",
    label: "رقم الهاتف",
    value: "551234567",
    endIcon: "check-circle",
    onChangeText: fn(),
  },

  parameters: {
    locale: "ar",
  },
};

function SearchPreview({
  label,
  initialValue,
  clearLabel,
  onChangeText,
}: {
  label: string;
  initialValue: string;
  clearLabel: string;
  onChangeText: (value: string) => void;
}) {
  const [value, setValue] = useState(initialValue);

  function handleChange(text: string) {
    setValue(text);
    onChangeText(text);
  }

  return (
    <AppInput
      variant="text"
      label={label}
      value={value}
      onChangeText={handleChange}
      startIcon="search"
      endIcon="x"
      onEndIconPress={() => handleChange("")}
      endIconAccessibilityLabel={clearLabel}
    />
  );
}

export const SearchEnglish: Story = {
  args: {
    variant: "text",
    label: "Search products",
    value: "Shoes",
    onChangeText: fn(),
  },

  parameters: {
    locale: "en",
  },

  render: (args) => (
    <SearchPreview
      label={args.label}
      initialValue={args.value}
      clearLabel="Clear search"
      onChangeText={args.onChangeText}
    />
  ),
};

export const SearchArabic: Story = {
  args: {
    variant: "text",
    label: "ابحث عن منتج",
    value: "أحذية",
    onChangeText: fn(),
  },

  parameters: {
    locale: "ar",
  },

  render: (args) => (
    <SearchPreview
      label={args.label}
      initialValue={args.value}
      clearLabel="مسح البحث"
      onChangeText={args.onChangeText}
    />
  ),
};