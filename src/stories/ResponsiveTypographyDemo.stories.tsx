import type { Meta, StoryObj } from "@storybook/react";
import { ResponsiveTypographyDemo } from "./ResponsiveTypographyDemo";

const meta: Meta<typeof ResponsiveTypographyDemo> = {
  title: "Design System/Responsive Typography",
  component: ResponsiveTypographyDemo,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Demonstra o sistema de tipografia responsiva baseado nos tokens do Figma, com tamanhos que se adaptam automaticamente aos breakpoints.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    text: {
      control: { type: "text" },
      description: "Texto de demonstração",
    },
    showBreakpoints: {
      control: { type: "boolean" },
      description: "Mostrar informações dos breakpoints",
    },
  },
} satisfies Meta<typeof ResponsiveTypographyDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Complete: Story = {
  args: {
    text: "Typography Scale",
    showBreakpoints: true,
  },
};

export const WithoutBreakpointInfo: Story = {
  args: {
    text: "Clean Typography Demo",
    showBreakpoints: false,
  },
};

export const HeadingExamples: Story = {
  render: () => (
    <div style={{ padding: "40px", fontFamily: "var(--font-family-default)" }}>
      <h1
        style={{
          fontSize: "var(--font-size-7xl)",
          fontWeight: "var(--font-weight-black)",
          margin: "0 0 16px 0",
          color: "var(--color-text-primary)",
        }}
      >
        Heading 1 (7xl)
      </h1>

      <h2
        style={{
          fontSize: "var(--font-size-6xl)",
          fontWeight: "var(--font-weight-bold)",
          margin: "0 0 16px 0",
          color: "var(--color-text-primary)",
        }}
      >
        Heading 2 (6xl)
      </h2>

      <h3
        style={{
          fontSize: "var(--font-size-5xl)",
          fontWeight: "var(--font-weight-semibold)",
          margin: "0 0 16px 0",
          color: "var(--color-text-primary)",
        }}
      >
        Heading 3 (5xl)
      </h3>

      <h4
        style={{
          fontSize: "var(--font-size-4xl)",
          fontWeight: "var(--font-weight-semibold)",
          margin: "0 0 16px 0",
          color: "var(--color-text-primary)",
        }}
      >
        Heading 4 (4xl)
      </h4>

      <h5
        style={{
          fontSize: "var(--font-size-3xl)",
          fontWeight: "var(--font-weight-medium)",
          margin: "0 0 16px 0",
          color: "var(--color-text-primary)",
        }}
      >
        Heading 5 (3xl)
      </h5>

      <h6
        style={{
          fontSize: "var(--font-size-2xl)",
          fontWeight: "var(--font-weight-medium)",
          margin: "0 0 24px 0",
          color: "var(--color-text-primary)",
        }}
      >
        Heading 6 (2xl)
      </h6>

      <p
        style={{
          fontSize: "var(--font-size-base)",
          fontWeight: "var(--font-weight-normal)",
          margin: "0 0 16px 0",
          color: "var(--color-text-primary)",
          maxWidth: "600px",
        }}
      >
        Este é um parágrafo usando o tamanho base. Os tamanhos de fonte são
        responsivos e se ajustam automaticamente quando a tela é maior que
        1500px, proporcionando uma melhor experiência de leitura em diferentes
        dispositivos.
      </p>

      <p
        style={{
          fontSize: "var(--font-size-sm)",
          color: "var(--color-text-secondary)",
          margin: 0,
          maxWidth: "600px",
        }}
      >
        Texto menor (sm) para informações secundárias, legendas e metadados.
        Mantém a legibilidade em todos os tamanhos de tela.
      </p>
    </div>
  ),
};
