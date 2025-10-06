import type { Meta, StoryObj } from "@storybook/react";
import { BorderRadiusDemo } from "./BorderRadiusDemo";

const meta: Meta<typeof BorderRadiusDemo> = {
  title: "Design System/Border Radius",
  component: BorderRadiusDemo,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Demonstra os tokens de border-radius extraídos do Figma Base Tokens do design system Folha.DS.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: { type: "select" },
      options: ["sm", "md", "lg"],
      description: "Tamanho dos elementos de demonstração",
    },
    figmaOnly: {
      control: { type: "boolean" },
      description: "Mostrar apenas os tokens extraídos diretamente do Figma",
    },
  },
} satisfies Meta<typeof BorderRadiusDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    size: "md",
    figmaOnly: false,
  },
};

export const FigmaTokensOnly: Story = {
  args: {
    size: "md",
    figmaOnly: true,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Mostra apenas os tokens extraídos diretamente do Figma Base Tokens: square (0px), radius-4 (4px), radius-8 (8px), radius-12 (12px), radius-16 (16px) e circle (10000px).",
      },
    },
  },
};

export const SmallSize: Story = {
  args: {
    size: "sm",
    figmaOnly: false,
  },
};

export const LargeSize: Story = {
  args: {
    size: "lg",
    figmaOnly: false,
  },
};

export const BorderRadiusShowcase: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
      <div>
        <h2
          style={{
            fontSize: "var(--font-size-8)",
            fontWeight: "var(--font-weight-bold)",
            marginBottom: "16px",
            color: "var(--color-text-primary)",
          }}
        >
          Tokens do Figma Base Tokens
        </h2>
        <BorderRadiusDemo figmaOnly={true} />
      </div>

      <div>
        <h2
          style={{
            fontSize: "var(--font-size-8)",
            fontWeight: "var(--font-weight-bold)",
            marginBottom: "16px",
            color: "var(--color-text-primary)",
          }}
        >
          Todos os Border Radius
        </h2>
        <BorderRadiusDemo figmaOnly={false} />
      </div>

      {/* Exemplos práticos */}
      <div>
        <h2
          style={{
            fontSize: "var(--font-size-8)",
            fontWeight: "var(--font-weight-bold)",
            marginBottom: "16px",
            color: "var(--color-text-primary)",
          }}
        >
          Exemplos Práticos
        </h2>

        <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
          {/* Button com radius-8 */}
          <button
            style={{
              padding: "12px 24px",
              background: "var(--color-primary-medium)",
              color: "white",
              border: "none",
              borderRadius: "8px", // radius-8 do Figma
              fontSize: "var(--font-size-5)",
              fontWeight: "var(--font-weight-medium)",
              cursor: "pointer",
            }}
          >
            Button (radius-8)
          </button>

          {/* Card com radius-12 */}
          <div
            style={{
              padding: "20px",
              background: "var(--color-card-bg)",
              border: "1px solid var(--color-card-border)",
              borderRadius: "12px", // radius-12 do Figma
              maxWidth: "200px",
            }}
          >
            <h4 style={{ margin: "0 0 8px 0", fontSize: "var(--font-size-5)" }}>
              Card
            </h4>
            <p
              style={{
                margin: 0,
                fontSize: "var(--font-size-4)",
                color: "var(--color-text-secondary)",
              }}
            >
              Usando radius-12 do Figma
            </p>
          </div>

          {/* Avatar circular */}
          <div
            style={{
              width: "50px",
              height: "50px",
              background: "var(--color-accent-medium)",
              borderRadius: "10000px", // circle do Figma
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "var(--font-size-5)",
              fontWeight: "var(--font-weight-bold)",
              color: "var(--color-text-primary)",
            }}
          >
            A
          </div>
        </div>
      </div>
    </div>
  ),
};
