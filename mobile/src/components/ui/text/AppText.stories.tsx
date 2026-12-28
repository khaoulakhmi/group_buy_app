import type { Meta, StoryObj } from "@storybook/react-native";
import type { ComponentProps } from "react";

import { useTranslation } from "react-i18next";

import { AppText } from "./AppText";
import { colors, typography } from "@/theme";

const meta: Meta<typeof AppText> = {
  title: "UI/AppText",
  component: AppText,

  argTypes: {
    variant: {
      control: "select",
      options: Object.keys(typography),
    },

    color: {
      control: "select",
      options: Object.keys(colors),
    },

    children: {
      control: "text",
    },
  },
};

export default meta;

type Story = StoryObj<typeof AppText>;

export const Display: Story = {
  args: {
    variant: "display",
    children: "مرحباً بك في أوارسَنيس",
  },
};

export const Body: Story = {
  args: {
    variant: "body",
    children: "اشتروا معاً، وفّروا أكثر",
  },
};

export const Price: Story = {
  args: {
    variant: "priceLg",
    color: "brandInk",
    children: "2,500 دج",
  },
};

export const Error: Story = {
  args: {
    variant: "caption",
    color: "dangerInk",
    children: "رقم الهاتف غير صالح",
  },
};

export const Success: Story = {
  args: {
    variant: "label",
    color: "successInk",
    children: "تمت العملية بنجاح",
  },
};

function LocalizedText(
  props: ComponentProps<typeof AppText>
) {
  const { t } = useTranslation();

  return (
    <AppText {...props}>
      {t("auth.welcome")}
    </AppText>
  );
}

export const Arabic: Story = {
  parameters: {
    locale: "ar",
  },
  args: {
    variant: "titleLg",
  },
  render: (args) => <LocalizedText {...args} />,
};

export const French: Story = {
  parameters: {
    locale: "fr",
  },
  args: {
    variant: "titleLg",
  },
  render: (args) => <LocalizedText {...args} />,
};

export const English: Story = {
  parameters: {
    locale: "en",
  },
  args: {
    variant: "titleLg",
  },
  render: (args) => <LocalizedText {...args} />,
};