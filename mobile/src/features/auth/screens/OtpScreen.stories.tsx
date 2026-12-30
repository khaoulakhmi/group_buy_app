import { useState } from "react";

import type {
  Meta,
  StoryObj,
} from "@storybook/react-native";

import { fn } from "storybook/test";

import {
  OtpScreen,
  type OtpScreenProps,
} from "./OtpScreen";

import { createOtpDeadlines } from "../utils/otp";

type OtpPreviewProps = Omit<
  OtpScreenProps,
  "resendAt" | "expiresAt"
> & {
  resendAfter?: number;
  expiresIn?: number;
};

function OtpPreview({
  resendAfter = 60,
  expiresIn = 300,
  onResend,
  ...props
}: OtpPreviewProps) {
  const [deadlines, setDeadlines] = useState(
    () =>
      createOtpDeadlines({
        resendAfter,
        expiresIn,
      }),
  );

  function handleResend() {
    setDeadlines(createOtpDeadlines());

    onResend();
  }

  return (
    <OtpScreen
      key={deadlines.expiresAt}
      {...props}
      {...deadlines}
      onResend={handleResend}
    />
  );
}

const meta: Meta<typeof OtpPreview> = {
  title: "Features/Auth/OtpScreen",

  component: OtpPreview,

  args: {
    phone: "+213551234567",
    onBack: fn(),
    onVerify: fn(),
    onResend: fn(),

    preview: true,
  },

  render: (args) => (
    <OtpPreview
      key={`${args.resendAfter}-${args.expiresIn}-${args.phone}`}
      {...args}
    />
  ),
};

export default meta;

type Story = StoryObj<typeof OtpPreview>;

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

export const ResendAvailable: Story = {
  args: {
    resendAfter: 0,
  },
};

export const Expired: Story = {
  args: {
    resendAfter: 0,
    expiresIn: 0,
  },
};

export const InvalidCode: Story = {
  args: {
    error: "رمز التحقق غير صالح",
  },

  parameters: {
    locale: "ar",
  },
};

export const Verifying: Story = {
  args: {
    verifying: true,
  },
};

export const Resending: Story = {
  args: {
    resendAfter: 0,
    resending: true,
  },
};