import type { Meta, StoryObj } from "@storybook/react";
import { GraphikDemo } from "./GraphikDemo";

const meta: Meta<typeof GraphikDemo> = {
  title: "Design System/Graphik Font Demo",
  component: GraphikDemo,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Demonstração completa da fonte Graphik com todos os pesos e tamanhos disponíveis.",
      },
    },
  },
  tags: ["autodocs"],
} satisfies Meta<typeof GraphikDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Complete: Story = {};

export const FontWeights: Story = {
  render: () => (
    <div style={{ padding: "20px", fontFamily: "var(--font-family-default)" }}>
      <h2
        style={{
          fontSize: "var(--font-size-9)",
          fontWeight: "var(--font-weight-bold)",
          marginBottom: "24px",
        }}
      >
        Graphik Font Weights
      </h2>

      <div style={{ display: "grid", gap: "20px" }}>
        <div
          style={{
            fontSize: "var(--font-size-8)",
            fontWeight: "var(--font-weight-thin)",
          }}
        >
          Graphik Thin (100) - Delicate and refined
        </div>
        <div
          style={{
            fontSize: "var(--font-size-8)",
            fontWeight: "var(--font-weight-extralight)",
          }}
        >
          Graphik Extralight (200) - Subtle and elegant
        </div>
        <div
          style={{
            fontSize: "var(--font-size-8)",
            fontWeight: "var(--font-weight-light)",
          }}
        >
          Graphik Light (300) - Clean and minimal
        </div>
        <div
          style={{
            fontSize: "var(--font-size-8)",
            fontWeight: "var(--font-weight-normal)",
          }}
        >
          Graphik Regular (400) - Default text weight
        </div>
        <div
          style={{
            fontSize: "var(--font-size-8)",
            fontWeight: "var(--font-weight-medium)",
          }}
        >
          Graphik Medium (500) - Balanced and versatile
        </div>
        <div
          style={{
            fontSize: "var(--font-size-8)",
            fontWeight: "var(--font-weight-semibold)",
          }}
        >
          Graphik Semibold (600) - Strong presence
        </div>
        <div
          style={{
            fontSize: "var(--font-size-8)",
            fontWeight: "var(--font-weight-bold)",
          }}
        >
          Graphik Bold (700) - For emphasis
        </div>
        <div
          style={{
            fontSize: "var(--font-size-8)",
            fontWeight: "var(--font-weight-extrabold)",
          }}
        >
          Graphik Black (800) - Maximum impact
        </div>
        <div
          style={{
            fontSize: "var(--font-size-8)",
            fontWeight: "var(--font-weight-black)",
          }}
        >
          Graphik Super (900) - Ultra bold
        </div>
      </div>
    </div>
  ),
};

export const ItalicVariations: Story = {
  render: () => (
    <div style={{ padding: "20px", fontFamily: "var(--font-family-default)" }}>
      <h2
        style={{
          fontSize: "var(--font-size-9)",
          fontWeight: "var(--font-weight-bold)",
          marginBottom: "24px",
        }}
      >
        Graphik Italic Variations
      </h2>

      <div style={{ display: "grid", gap: "16px" }}>
        <div
          style={{
            fontSize: "var(--font-size-7)",
            fontWeight: "var(--font-weight-light)",
            fontStyle: "italic",
          }}
        >
          Graphik Light Italic - Elegant and refined
        </div>
        <div
          style={{
            fontSize: "var(--font-size-7)",
            fontWeight: "var(--font-weight-normal)",
            fontStyle: "italic",
          }}
        >
          Graphik Regular Italic - Perfect for emphasis
        </div>
        <div
          style={{
            fontSize: "var(--font-size-7)",
            fontWeight: "var(--font-weight-medium)",
            fontStyle: "italic",
          }}
        >
          Graphik Medium Italic - Balanced style
        </div>
        <div
          style={{
            fontSize: "var(--font-size-7)",
            fontWeight: "var(--font-weight-semibold)",
            fontStyle: "italic",
          }}
        >
          Graphik Semibold Italic - Strong and stylish
        </div>
        <div
          style={{
            fontSize: "var(--font-size-7)",
            fontWeight: "var(--font-weight-bold)",
            fontStyle: "italic",
          }}
        >
          Graphik Bold Italic - Maximum emphasis
        </div>
      </div>
    </div>
  ),
};
