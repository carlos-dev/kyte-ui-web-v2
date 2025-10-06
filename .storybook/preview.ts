import type { Preview } from "@storybook/react-vite";
import React from "react";
import "../src/index.css";

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },

    backgrounds: {
      default: "dark",
      values: [
        {
          name: "light",
          value: "#ffffff",
        },
        {
          name: "dark",
          value: "#1c1c1c",
        },
      ],
    },

    a11y: {
      test: "todo",
    },
  },

  globalTypes: {
    theme: {
      description: "Global theme for components",
      defaultValue: "light",
      toolbar: {
        title: "Theme",
        icon: "circlehollow",
        items: ["light", "dark"],
        dynamicTitle: true,
      },
    },
  },

  decorators: [
    (Story, context) => {
      const theme = context.globals.theme || "light";
      console.log({ theme: context.globals.theme });

      return React.createElement(
        "div",
        {
          className: theme,
          style: {
            minHeight: "100vh",
            backgroundColor: "var(--color-background)",
            color: "var(--color-text-primary)",
            padding: "1rem",
          },
        },
        React.createElement(Story)
      );
    },
  ],
};

export default preview;
