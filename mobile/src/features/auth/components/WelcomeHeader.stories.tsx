import type { Meta, StoryObj } from "@storybook/react-native";
import { fn } from "storybook/test";
import { View } from "react-native";

import { WelcomeHeader } from "./WelcomeHeader";
import { colors, spacing } from "@/theme";

const meta: Meta<typeof WelcomeHeader> = {
  title: "Auth/WelcomeHeader",
  component: WelcomeHeader,

  decorators: [
    (Story) => (
      <View
        style={{
          backgroundColor: colors.feedBg,
          padding: spacing[4],
        }}
      >
        <Story />
      </View>
    ),
  ],

  args: {
    brandName: "ونشريس",
    languageLabel: "Français",
    onLanguagePress: fn(),
  },
};

export default meta;

type Story = StoryObj<typeof WelcomeHeader>;

export const Arabic: Story = {
  parameters: {
    locale: "ar",
  },
};

export const French: Story = {
  parameters: {
    locale: "fr",
  },

  args: {
    brandName: "Ouarsenis",
    languageLabel: "العربية",
  },
};