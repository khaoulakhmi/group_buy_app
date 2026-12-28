import type { Preview } from "@storybook/react-native";

import { StorybookProviders } from "./StorybookProviders";

const preview: Preview = {
  decorators: [
    (Story, context) => {
      const locale = context.parameters.locale;

      return (
        <StorybookProviders
          locale={
            locale === "fr" || locale === "en"
              ? locale
              : "ar"
          }
        >
          <Story />
        </StorybookProviders>
      );
    },
  ],

  parameters: {
    layout: "fullscreen",
  },
};

export default preview;