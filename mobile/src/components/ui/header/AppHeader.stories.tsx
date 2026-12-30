import type {
  Meta,
  StoryObj,
} from "@storybook/react-native";

import { View } from "react-native";
import { fn } from "storybook/test";

import { colors, spacing } from "@/theme";

import { AppHeader } from "./AppHeader";

const meta: Meta<typeof AppHeader> = {
  title: "UI/AppHeader",
  component: AppHeader,

  args: {
    title: "Phone number",
    onBack: fn(),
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
};

export default meta;

type Story = StoryObj<typeof AppHeader>;

export const English: Story = {
  parameters: {
    locale: "en",
  },
};

export const Arabic: Story = {
  args: {
    title: "رقم الهاتف",
  },

  parameters: {
    locale: "ar",
  },
};

export const French: Story = {
  args: {
    title: "Numéro de téléphone",
  },

  parameters: {
    locale: "fr",
  },
};

export const WithEndAction: Story = {
  args: {
    endAction: {
      icon: "help-circle",
      accessibilityLabel: "Help",
      onPress: fn(),
    },
  },

  parameters: {
    locale: "en",
  },
};

export const ArabicWithEndAction: Story = {
  args: {
    title: "رقم الهاتف",

    endAction: {
      icon: "help-circle",
      accessibilityLabel: "المساعدة",
      onPress: fn(),
    },
  },

  parameters: {
    locale: "ar",
  },
};

export const WithoutTitle: Story = {
  args: {
    title: undefined,
  },
};

export const Dark: Story = {
  args: {
    title: "Explore offers",
    tone: "dark",

    endAction: {
      icon: "search",
      accessibilityLabel: "Search",
      onPress: fn(),
    },
  },

  parameters: {
    locale: "en",
  },
};