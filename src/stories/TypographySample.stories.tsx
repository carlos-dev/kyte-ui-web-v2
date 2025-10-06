import type { Meta, StoryObj } from "@storybook/react";
import { TypographySample } from "./TypographySample";
import { typographyTokens } from "../tokens/typography";

const meta: Meta<typeof TypographySample> = {
  title: "Design System/Typography",
  component: TypographySample,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Demonstra os tokens de tipografia com fonte Graphik em todos os pesos e tamanhos disponíveis.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: { type: "select" },
      options: [
        "4xs",
        "3xs",
        "2xs",
        "xs",
        "sm",
        "base",
        "lg",
        "xl",
        "2xl",
        "3xl",
        "4xl",
        "5xl",
        "6xl",
        "7xl",
      ],
      description: "Tamanho da fonte responsivo",
    },
    weight: {
      control: { type: "select" },
      options: [
        "thin",
        "extralight",
        "light",
        "normal",
        "medium",
        "semibold",
        "bold",
        "extrabold",
        "black",
      ],
      description: "Peso da fonte Graphik",
    },
  },
} satisfies Meta<typeof TypographySample>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    size: "base",
    weight: "normal",
  },
};

export const AllSizes = () => (
  <div className="space-y-6">
    <h2 className="text-2xl font-bold mb-6">Typography Scale</h2>

    {Object.entries(typographyTokens.fontSize).map(([key, value]) => (
      <div key={key} className="flex items-center gap-4">
        <div
          className="w-12 text-right text-sm font-mono"
          style={{ color: "var(--color-text-secondary)" }}
        >
          {key}
        </div>
        <TypographySample
          size={key as keyof typeof typographyTokens.fontSize}
          text={`Font size ${key} - ${value}`}
        />
      </div>
    ))}
  </div>
);

export const AllWeights = () => (
  <div className="space-y-4">
    <h2 className="text-2xl font-bold mb-6">Font Weights</h2>

    {Object.entries(typographyTokens.fontWeight).map(([key, value]) => (
      <div key={key}>
        <TypographySample
          weight={key as keyof typeof typographyTokens.fontWeight}
          text={`${
            key.charAt(0).toUpperCase() + key.slice(1)
          } weight (${value})`}
        />
      </div>
    ))}
  </div>
);

export const FontFamilies = () => (
  <div className="space-y-4">
    <h2 className="text-2xl font-bold mb-6">Font Families</h2>

    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-semibold mb-2">Graphik (Default)</h3>
        <div style={{ fontFamily: typographyTokens.fontFamily.default }}>
          The quick brown fox jumps over the lazy dog
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-2">System Font</h3>
        <div style={{ fontFamily: typographyTokens.fontFamily.system }}>
          The quick brown fox jumps over the lazy dog
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-2">Monospace</h3>
        <div style={{ fontFamily: typographyTokens.fontFamily.mono }}>
          The quick brown fox jumps over the lazy dog
        </div>
      </div>
    </div>
  </div>
);
