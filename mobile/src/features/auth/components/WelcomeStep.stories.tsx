import type { Meta, StoryObj } from "@storybook/react-native";
import { View } from "react-native";

import { WelcomeStep } from "./WelcomeStep";
import { colors, spacing } from "@/theme";

const meta: Meta<typeof WelcomeStep> = {
  title: "Auth/WelcomeStep",
  component: WelcomeStep,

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
    number: 1,
    description: "اختر المنتج واضغط «اطلب الآن»",
  },
};

export default meta;

type Story = StoryObj<typeof WelcomeStep>;

export const FirstStep: Story = {};

export const SecondStep: Story = {
  args: {
    number: 2,
    description: "نؤكّد طلبك ونرسل لك وصل الاستلام",
  },
};

export const ThirdStep: Story = {
  args: {
    number: 3,
    description: "استلم من المحل وادفع نقداً",
  },
};

export const French: Story = {
  parameters: {
    locale: "fr",
  },

  args: {
    description: "Choisissez un produit et commandez",
  },
};