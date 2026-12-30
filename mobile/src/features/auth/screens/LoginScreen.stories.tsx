import type {
  Meta,
  StoryObj,
} from "@storybook/react-native";

import { fn } from "storybook/test";

import { LoginScreen } from "./LoginScreen";

const meta: Meta<typeof LoginScreen> = {
  title: "Features/Auth/LoginScreen",

  component: LoginScreen,

  args: {
    onBack: fn(),
    onSubmit: fn(),
    onSellerPress: fn(),
  },
};

export default meta;

type Story = StoryObj<typeof LoginScreen>;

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

export const Loading: Story = {
  args: {
    loading: true,
  },

  parameters: {
    locale: "ar",
  },
};

export const ServerError: Story = {
  args: {
    submitError: "تعذر الاتصال بالخادم",
  },

  parameters: {
    locale: "ar",
  },
};