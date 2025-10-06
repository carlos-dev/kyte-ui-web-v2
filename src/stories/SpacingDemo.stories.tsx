import type { Meta, StoryObj } from "@storybook/react";
import { SpacingDemo } from "./SpacingDemo";
import { spacingTokens } from "../tokens/spacing";

const meta: Meta<typeof SpacingDemo> = {
  title: "Design System/Spacing",
  component: SpacingDemo,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Demonstra os tokens de spacing para padding, margin e gap baseados numa escala consistente.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    spacing: {
      control: { type: "select" },
      options: [
        ...Object.keys(spacingTokens.spacing),
        ...Object.keys(spacingTokens.semantic),
      ],
      description: "Token de spacing a ser demonstrado",
    },
    showVisual: {
      control: { type: "boolean" },
      description: "Mostrar demonstração visual do spacing",
    },
  },
} satisfies Meta<typeof SpacingDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    spacing: 4,
    showVisual: true,
  },
};

export const AllSpacingTokens: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      <div>
        <h2
          style={{
            fontSize: "var(--font-size-2xl)",
            fontWeight: "var(--font-weight-bold)",
            marginBottom: "16px",
            color: "var(--color-text-primary)",
          }}
        >
          Numeric Spacing Scale
        </h2>

        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {Object.keys(spacingTokens.spacing).map((key) => (
            <div
              key={key}
              style={{ display: "flex", alignItems: "center", gap: "16px" }}
            >
              <div
                style={{
                  minWidth: "60px",
                  textAlign: "right",
                  fontSize: "var(--font-size-xs)",
                  fontFamily: "var(--font-family-mono)",
                  color: "var(--color-text-secondary)",
                }}
              >
                {key}:
              </div>
              <SpacingDemo
                spacing={Number(key) as keyof typeof spacingTokens.spacing}
                showVisual={true}
              />
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2
          style={{
            fontSize: "var(--font-size-2xl)",
            fontWeight: "var(--font-weight-bold)",
            marginBottom: "16px",
            color: "var(--color-text-primary)",
          }}
        >
          Semantic Spacing
        </h2>

        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {Object.keys(spacingTokens.semantic).map((key) => (
            <div
              key={key}
              style={{ display: "flex", alignItems: "center", gap: "16px" }}
            >
              <div
                style={{
                  minWidth: "60px",
                  textAlign: "right",
                  fontSize: "var(--font-size-xs)",
                  fontFamily: "var(--font-family-mono)",
                  color: "var(--color-text-secondary)",
                }}
              >
                {key}:
              </div>
              <SpacingDemo
                spacing={key as keyof typeof spacingTokens.semantic}
                showVisual={true}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  ),
};
