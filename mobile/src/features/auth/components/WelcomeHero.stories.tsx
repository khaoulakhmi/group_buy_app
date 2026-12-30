import type { Meta, StoryObj } from "@storybook/react-native";
import { View } from "react-native";

import { WelcomeHero } from "./WelcomeHero";
import { colors, spacing } from "@/theme";

const meta: Meta<typeof WelcomeHero> = {
  title: "Auth/WelcomeHero",
  component: WelcomeHero,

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
    label: "كل المحلات",
    placeholderLabel: "صورة منتج",
    firstImage: require("@/assets/images/img.jpg"),
    secondImage: require("@/assets/images/img2.jpg"),
  },
};

export default meta;

type Story = StoryObj<typeof WelcomeHero>;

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
    label: "Tous les magasins",
    placeholderLabel: "Produit",
  },
};