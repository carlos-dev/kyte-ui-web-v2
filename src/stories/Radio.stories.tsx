import type { Meta, StoryObj } from "@storybook/react";
import { Radio } from "../components/Radio";
import { RadioGroup } from "../components/RadioGroup";

const meta: Meta<typeof Radio> = {
  title: "Components/Radio",
  component: Radio,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Componente Radio Button extraído do Figma via MCP. Suporta todos os estados: normal, checked, disabled e checked+disabled. Design fiel às especificações do Figma com cores e transições precisas.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    value: {
      control: { type: "text" },
      description: "Valor único para o radio button",
    },
    name: {
      control: { type: "text" },
      description: "Nome do grupo de radio buttons",
    },
    checked: {
      control: { type: "boolean" },
      description: "Se o radio está selecionado",
    },
    disabled: {
      control: { type: "boolean" },
      description: "Se o radio está desabilitado",
    },
    label: {
      control: { type: "text" },
      description: "Texto do label",
    },
    size: {
      control: { type: "select" },
      options: ["small", "medium", "large"],
      description: "Tamanho do radio button",
    },
    onChange: {
      action: "changed",
      description: "Callback quando o valor muda",
    },
  },
} satisfies Meta<typeof Radio>;

export default meta;
type Story = StoryObj<typeof meta>;

// Stories básicas do Radio
export const Default: Story = {
  args: {
    value: "option1",
    name: "example",
    label: "Opção padrão",
  },
};

export const Checked: Story = {
  args: {
    value: "option1",
    name: "example",
    label: "Opção selecionada",
    checked: true,
  },
};

export const Disabled: Story = {
  args: {
    value: "option1",
    name: "example",
    label: "Opção desabilitada",
    disabled: true,
  },
};

export const CheckedDisabled: Story = {
  args: {
    value: "option1",
    name: "example",
    label: "Selecionada e desabilitada",
    checked: true,
    disabled: true,
  },
};

export const WithoutLabel: Story = {
  args: {
    value: "option1",
    name: "example",
  },
};

// Tamanhos
export const Small: Story = {
  args: {
    value: "option1",
    name: "example",
    label: "Radio pequeno",
    size: "small",
  },
};

export const Large: Story = {
  args: {
    value: "option1",
    name: "example",
    label: "Radio grande",
    size: "large",
  },
};

// Demonstração de todos os estados
export const AllStates = () => (
  <div className="space-y-8 p-6">
    <div>
      <h3 className="text-lg font-semibold mb-4">Estados do Radio Button</h3>
      <div className="grid grid-cols-2 gap-6">
        <div className="space-y-4">
          <h4 className="font-medium text-sm text-gray-600">Estados Normais</h4>
          <Radio value="1" name="states" label="Normal (não selecionado)" />
          <Radio value="2" name="states" label="Selecionado" checked />
        </div>
        <div className="space-y-4">
          <h4 className="font-medium text-sm text-gray-600">Estados Desabilitados</h4>
          <Radio value="3" name="states" label="Desabilitado" disabled />
          <Radio value="4" name="states" label="Selecionado + Desabilitado" checked disabled />
        </div>
      </div>
    </div>

    <div>
      <h3 className="text-lg font-semibold mb-4">Tamanhos</h3>
      <div className="flex items-center gap-8">
        <Radio value="small" name="sizes" label="Pequeno" size="small" />
        <Radio value="medium" name="sizes" label="Médio" size="medium" />
        <Radio value="large" name="sizes" label="Grande" size="large" />
      </div>
    </div>

    <div>
      <h3 className="text-lg font-semibold mb-4">Cores do Figma</h3>
      <div className="bg-gray-50 p-4 rounded-lg">
        <p className="text-sm text-gray-600 mb-4">
          Cores extraídas diretamente do Figma:
        </p>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-[#2dd2ad] rounded-full"></div>
              <span>Primary: #2dd2ad</span>
            </div>
            <div className="flex items-center gap-2 mt-2">
              <div className="w-4 h-4 bg-[#d5f6ee] rounded-full"></div>
              <span>Container: #d5f6ee</span>
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-[rgba(21,24,30,0.04)] border border-[rgba(21,24,30,0.24)] rounded-full"></div>
              <span>Border: rgba(21,24,30,0.24)</span>
            </div>
            <div className="flex items-center gap-2 mt-2">
              <div className="w-4 h-4 bg-[rgba(21,24,30,0.04)] rounded-full"></div>
              <span>Background: rgba(21,24,30,0.04)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

AllStates.parameters = {
  layout: "fullscreen",
};

type RadioGroupStory = StoryObj<Meta<typeof RadioGroup>>;

export const RadioGroupDefault: RadioGroupStory = {
  render: (args) => <RadioGroup {...args} />,
  args: {
    name: "payment",
    label: "Método de Pagamento",
    options: [
      { value: "credit", label: "Cartão de Crédito" },
      { value: "debit", label: "Cartão de Débito" },
      { value: "pix", label: "PIX" },
    ],
    defaultValue: "pix",
  },
};

export const RadioGroupHorizontal: RadioGroupStory = {
  render: (args) => <RadioGroup {...args} />,
  args: {
    name: "size",
    label: "Tamanho",
    orientation: "horizontal",
    options: [
      { value: "p", label: "P" },
      { value: "m", label: "M" },
      { value: "g", label: "G" },
    ],
  },
};

export const RadioGroupWithHelperText: RadioGroupStory = {
  render: (args) => <RadioGroup {...args} />,
  args: {
    name: "subscription",
    label: "Plano de Assinatura",
    required: true,
    helperText: "Escolha o plano que melhor se adequa às suas necessidades",
    options: [
      { value: "basic", label: "Básico - R$ 9,90/mês" },
      { value: "pro", label: "Pro - R$ 19,90/mês" },
      { value: "enterprise", label: "Enterprise - R$ 49,90/mês" },
    ],
  },
};

export const RadioGroupDisabled: RadioGroupStory = {
  render: (args) => <RadioGroup {...args} />,
  args: {
    name: "disabled",
    label: "Opções Indisponíveis",
    disabled: true,
    options: [
      { value: "option1", label: "Opção 1" },
      { value: "option2", label: "Opção 2" },
      { value: "option3", label: "Opção 3" },
    ],
    defaultValue: "option2",
  },
};

export const RadioGroupMixed: RadioGroupStory = {
  render: (args) => <RadioGroup {...args} />,
  args: {
    name: "mixed",
    label: "Opções Mistas",
    helperText: "Algumas opções podem estar indisponíveis",
    options: [
      { value: "available1", label: "Disponível 1" },
      { value: "disabled1", label: "Indisponível 1", disabled: true },
      { value: "available2", label: "Disponível 2" },
      { value: "disabled2", label: "Indisponível 2", disabled: true },
    ],
  },
};
