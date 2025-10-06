import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "../components/Button";

const meta = {
  title: "Components/Button",
  component: Button,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Componente Button baseado no design system do Figma. Suporta três variantes principais: filled, outline e ghost, com estados de hover e disabled.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["filled", "outline", "ghost"],
      description: "Variante visual do botão",
      table: {
        defaultValue: { summary: "filled" },
      },
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
      description: "Tamanho do botão",
      table: {
        defaultValue: { summary: "md" },
      },
    },
    disabled: {
      control: "boolean",
      description: "Estado desabilitado",
    },
    loading: {
      control: "boolean",
      description: "Estado de carregamento",
    },
    children: {
      control: "text",
      description: "Conteúdo do botão",
    },
    startIcon: {
      control: false,
      description: "Ícone antes do texto",
    },
    endIcon: {
      control: false,
      description: "Ícone depois do texto",
    },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

// Histórias principais - variantes do design do Figma
export const Filled: Story = {
  args: {
    variant: "filled",
    children: "Button",
  },
};

export const Outline: Story = {
  args: {
    variant: "outline",
    children: "Button",
  },
};

export const Ghost: Story = {
  args: {
    variant: "ghost",
    children: "Button",
  },
};

// Tamanhos
export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Button variant="filled" size="sm">
        Small
      </Button>
      <Button variant="filled" size="md">
        Medium
      </Button>
      <Button variant="filled" size="lg">
        Large
      </Button>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Diferentes tamanhos do botão. O tamanho médio (md) segue a altura mínima de 48px do design system.",
      },
    },
  },
};

// Estados
export const States: Story = {
  render: () => (
    <div className="grid grid-cols-3 gap-4">
      {/* Filled States */}
      <div className="space-y-2">
        <h3 className="text-sm font-semibold text-gray-700">Filled</h3>
        <Button variant="filled">Default</Button>
        <Button variant="filled" disabled>
          Disabled
        </Button>
        <Button variant="filled" loading>
          Loading
        </Button>
      </div>

      {/* Outline States */}
      <div className="space-y-2">
        <h3 className="text-sm font-semibold text-gray-700">Outline</h3>
        <Button variant="outline">Default</Button>
        <Button variant="outline" disabled>
          Disabled
        </Button>
        <Button variant="outline" loading>
          Loading
        </Button>
      </div>

      {/* Ghost States */}
      <div className="space-y-2">
        <h3 className="text-sm font-semibold text-gray-700">Ghost</h3>
        <Button variant="ghost">Default</Button>
        <Button variant="ghost" disabled>
          Disabled
        </Button>
        <Button variant="ghost" loading>
          Loading
        </Button>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Diferentes estados dos botões: default, disabled e loading para cada variante.",
      },
    },
  },
};

// Com ícones
export const WithIcons: Story = {
  render: () => (
    <div className="space-y-4">
      <div className="flex gap-4">
        <Button
          variant="filled"
          startIcon={
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4v16m8-8H4"
              />
            </svg>
          }
        >
          Add Item
        </Button>

        <Button
          variant="outline"
          endIcon={
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          }
        >
          Next
        </Button>
      </div>

      <div className="flex gap-4">
        <Button
          variant="ghost"
          startIcon={
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          }
        >
          Back
        </Button>

        <Button
          variant="filled"
          startIcon={
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </svg>
          }
          endIcon={
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          }
        >
          Like & Share
        </Button>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Botões com ícones no início (startIcon) e/ou no final (endIcon).",
      },
    },
  },
};

// Loading states
export const LoadingStates: Story = {
  render: () => (
    <div className="flex gap-4">
      <Button variant="filled" loading>
        Processing...
      </Button>
      <Button variant="outline" loading>
        Loading...
      </Button>
      <Button variant="ghost" loading>
        Please wait...
      </Button>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "Botões em estado de carregamento com spinner animado.",
      },
    },
  },
};

// Interactive example
export const Interactive: Story = {
  args: {
    variant: "filled",
    size: "md",
    children: "Click me!",
    disabled: false,
    loading: false,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Exemplo interativo onde você pode testar todas as propriedades do botão.",
      },
    },
  },
};

// Design System Showcase - Matriz como no Figma
export const DesignSystemMatrix: Story = {
  render: () => (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-lg font-bold text-gray-900 mb-2">
          Design System - Button Matrix
        </h3>
        <p className="text-sm text-gray-600">
          Baseado no design system do Figma
        </p>
      </div>

      <div className="grid grid-cols-4 gap-6 p-6 bg-gray-50 rounded-xl">
        {/* Header */}
        <div></div>
        <div className="text-center font-semibold text-gray-700">Filled</div>
        <div className="text-center font-semibold text-gray-700">Outline</div>
        <div className="text-center font-semibold text-gray-700">Ghost</div>

        {/* Default Row */}
        <div className="font-semibold text-gray-700 flex items-center">
          Default
        </div>
        <Button variant="filled">Button</Button>
        <Button variant="outline">Button</Button>
        <Button variant="ghost">Button</Button>

        {/* Disabled Row */}
        <div className="font-semibold text-gray-700 flex items-center">
          Disabled
        </div>
        <Button variant="filled" disabled>
          Button
        </Button>
        <Button variant="outline" disabled>
          Button
        </Button>
        <Button variant="ghost" disabled>
          Button
        </Button>

        {/* Loading Row */}
        <div className="font-semibold text-gray-700 flex items-center">
          Loading
        </div>
        <Button variant="filled" loading>
          Button
        </Button>
        <Button variant="outline" loading>
          Button
        </Button>
        <Button variant="ghost" loading>
          Button
        </Button>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Matriz completa do sistema de design mostrando todas as variantes e estados, replicando o layout do Figma.",
      },
    },
  },
};
