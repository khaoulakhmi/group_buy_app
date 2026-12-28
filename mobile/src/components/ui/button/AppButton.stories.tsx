import type { Meta, StoryObj } from "@storybook/react-native";
import { fn } from "storybook/test";
import { View } from "react-native";

import { AppButton } from "./AppButton";
import { colors, spacing } from "@/theme";

const meta: Meta<typeof AppButton> = {
  title: "UI/AppButton",
  component: AppButton,

  args: {
    label: "متابعة",
    onPress: fn(),
    variant: "primary",
    tone: "light",
  },

  decorators: [
    (Story, context) => (
      <View
        style={{
          padding: spacing[4],
          backgroundColor:
            context.args.tone === "dark"
              ? colors.feedBg
              : colors.surface,
        }}
      >
        <Story />
      </View>
    ),
  ],

  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "brand", "outline", "ghost"],
    },

    tone: {
      control: "select",
      options: ["light", "dark"],
    },

    disabled: {
      control: "boolean",
    },

    loading: {
      control: "boolean",
    },
  },
};

export default meta;

type Story = StoryObj<typeof AppButton>;

export const Primary: Story = {};

export const Brand: Story = {
  args: {
    label: "ابدأ",
    variant: "brand",
    tone: "dark",
  },
};

export const Language: Story = {
  args: {
    label: "Français",
    variant: "outline",
    tone: "dark",
    size: "compact",
    fullWidth: false,
  },
};

export const Guest: Story = {
  args: {
    label: "تصفّح المنتجات بدون حساب",
    variant: "ghost",
    tone: "dark",
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
};

export const Loading: Story = {
  args: {
    loading: true,
  },
};