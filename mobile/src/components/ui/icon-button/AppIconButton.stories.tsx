import type {
  Meta,
  StoryObj,
} from "@storybook/react-native";

import { View } from "react-native";
import { fn } from "storybook/test";

import { colors, spacing } from "@/theme";

import { AppIconButton } from "./AppIconButton";

const meta: Meta<typeof AppIconButton> = {
  title: "UI/AppIconButton",
  component: AppIconButton,

  args: {
    name: "arrow-left",
    accessibilityLabel: "Go back",
    onPress: fn(),
    variant: "outline",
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

type Story = StoryObj<typeof AppIconButton>;

export const Outline: Story = {};

export const Primary: Story = {
  args: {
    variant: "primary",
  },
};

export const Brand: Story = {
  args: {
    variant: "brand",
  },
};

export const Ghost: Story = {
  args: {
    variant: "ghost",
  },
};

export const Circle: Story = {
  args: {
    name: "heart",
    shape: "circle",
    variant: "brand",
    accessibilityLabel: "Add to favorites",
  },
};

export const Dark: Story = {
  args: {
    tone: "dark",
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
};

export const Compact: Story = {
  args: {
    name: "x",
    size: "compact",
    iconSize: 20,
    variant: "ghost",
    accessibilityLabel: "Close",
  },
};