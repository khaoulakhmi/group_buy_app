import type { Meta, StoryObj } from "@storybook/react-native";

import { AppIcon } from "./AppIcon";
import { colors } from "@/theme";

const meta: Meta<typeof AppIcon> = {
  title: "UI/AppIcon",
  component: AppIcon,

  args: {
    name: "shopping-bag",
    size: 24,
    color: "ink",
  },

  argTypes: {
    size: {
      control: "number",
    },

    color: {
      control: "select",
      options: Object.keys(colors),
    },
  },
};

export default meta;

type Story = StoryObj<typeof AppIcon>;

export const Default: Story = {};

export const Search: Story = {
  args: {
    name: "search",
  },
};

export const Success: Story = {
  args: {
    name: "check-circle",
    color: "success",
  },
};