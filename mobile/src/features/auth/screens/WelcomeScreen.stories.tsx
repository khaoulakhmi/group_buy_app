import type { Meta, StoryObj } from "@storybook/react-native";
import { fn } from "storybook/test";

import { WelcomeScreen } from "./WelcomeScreen";

const meta = {
  title: "Auth/Screens/Welcome",
  component: WelcomeScreen,

  args: {
    onStart: fn(),
    onBrowse: fn(),
    onLanguagePress: fn(),
  },

  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof WelcomeScreen>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Arabic: Story = {
  parameters: {
    locale: "ar",
  },
};

export const French: Story = {
  parameters: {
    locale: "fr",
  },
};

export const English: Story = {
  parameters: {
    locale: "en",
  },
};