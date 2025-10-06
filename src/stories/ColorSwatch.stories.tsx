import type { Meta, StoryObj } from "@storybook/react";
import { ColorSwatch } from "./ColorSwatch";
import { colorTokens } from "../tokens/colors";

const meta: Meta<typeof ColorSwatch> = {
  title: "Design System/Colors",
  component: ColorSwatch,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof ColorSwatch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const SingleSwatch: Story = {
  args: {
    name: "Blue 500",
    value: colorTokens.blue[500],
    size: "medium",
  },
};

export const AllColors = () => (
  <div className="p-6">
    <h2 className="text-2xl font-bold mb-6">Design System - Color Tokens</h2>

    {/* Primary Colors (Teal) */}
    <div className="mb-8">
      <h3 className="text-lg font-semibold mb-4">Primary Colors (Teal)</h3>
      <div className="flex gap-4">
        <ColorSwatch name="Ultralight" value={colorTokens.primary.ultralight} />
        <ColorSwatch name="Light" value={colorTokens.primary.light} />
        <ColorSwatch name="Medium" value={colorTokens.primary.medium} />
        <ColorSwatch name="Dark" value={colorTokens.primary.dark} />
        <ColorSwatch name="Ultradark" value={colorTokens.primary.ultradark} />
      </div>
    </div>

    {/* Secondary Colors (Blue-Gray) */}
    <div className="mb-8">
      <h3 className="text-lg font-semibold mb-4">
        Secondary Colors (Blue-Gray)
      </h3>
      <div className="flex gap-4">
        <ColorSwatch
          name="Ultralight"
          value={colorTokens.secondary.ultralight}
        />
        <ColorSwatch name="Light" value={colorTokens.secondary.light} />
        <ColorSwatch name="Medium" value={colorTokens.secondary.medium} />
        <ColorSwatch name="Dark" value={colorTokens.secondary.dark} />
        <ColorSwatch name="Ultradark" value={colorTokens.secondary.ultradark} />
      </div>
    </div>

    {/* Surface Colors */}
    <div className="mb-8">
      <h3 className="text-lg font-semibold mb-4">Surface Colors</h3>
      <div className="flex gap-4">
        <ColorSwatch name="White" value={colorTokens.surface.white} />
        <ColorSwatch name="Light" value={colorTokens.surface.light} />
      </div>
    </div>

    {/* Semantic Colors */}
    <div className="mb-8">
      <h3 className="text-lg font-semibold mb-4">Semantic Colors</h3>

      <h4 className="text-md font-medium mb-2">Info</h4>
      <div className="flex gap-4 mb-4">
        <ColorSwatch
          name="Info Ultralight"
          value={colorTokens.semantic.info.ultralight}
        />
        <ColorSwatch
          name="Info Light"
          value={colorTokens.semantic.info.light}
        />
        <ColorSwatch
          name="Info Medium"
          value={colorTokens.semantic.info.medium}
        />
        <ColorSwatch name="Info Dark" value={colorTokens.semantic.info.dark} />
        <ColorSwatch
          name="Info Ultradark"
          value={colorTokens.semantic.info.ultradark}
        />
      </div>

      <h4 className="text-md font-medium mb-2">Error</h4>
      <div className="flex gap-4 mb-4">
        <ColorSwatch
          name="Error Light"
          value={colorTokens.semantic.error.light}
        />
        <ColorSwatch
          name="Error Medium"
          value={colorTokens.semantic.error.medium}
        />
        <ColorSwatch
          name="Error Dark"
          value={colorTokens.semantic.error.dark}
        />
      </div>

      <h4 className="text-md font-medium mb-2">Alert</h4>
      <div className="flex gap-4 mb-4">
        <ColorSwatch
          name="Alert Light"
          value={colorTokens.semantic.alert.light}
        />
        <ColorSwatch
          name="Alert Medium"
          value={colorTokens.semantic.alert.medium}
        />
        <ColorSwatch
          name="Alert Dark"
          value={colorTokens.semantic.alert.dark}
        />
      </div>
    </div>

    {/* Accent Colors */}
    <div className="mb-8">
      <h3 className="text-lg font-semibold mb-4">Accent Colors</h3>
      <div className="flex gap-4">
        <ColorSwatch name="Purple 500" value={colorTokens.purple[500]} />
        <ColorSwatch name="Pink 500" value={colorTokens.pink[500]} />
        <ColorSwatch name="Accent Medium" value={colorTokens.accent.medium} />
      </div>
    </div>

    {/* Cores Neutras */}
    <div className="mb-8">
      <h3 className="text-lg font-semibold mb-4">Neutral Colors</h3>
      <div className="flex gap-4">
        <ColorSwatch name="White" value={colorTokens.neutral.white} />
        <ColorSwatch name="Black" value={colorTokens.neutral.black} />
      </div>
    </div>

    {/* Cores Blue */}
    <div className="mb-8">
      <h3 className="text-lg font-semibold mb-4">Blue Colors</h3>
      <div className="flex gap-4">
        <ColorSwatch name="Blue 500" value={colorTokens.blue[500]} />
      </div>
    </div>

    {/* Blue-Gray Palette */}
    <div className="mb-8">
      <h3 className="text-lg font-semibold mb-4">Blue-Gray Palette</h3>
      <div className="grid grid-cols-5 gap-4">
        <ColorSwatch name="Blue Gray 50" value={colorTokens.blueGray[50]} />
        <ColorSwatch name="Blue Gray 100" value={colorTokens.blueGray[100]} />
        <ColorSwatch name="Blue Gray 200" value={colorTokens.blueGray[200]} />
        <ColorSwatch name="Blue Gray 300" value={colorTokens.blueGray[300]} />
        <ColorSwatch name="Blue Gray 400" value={colorTokens.blueGray[400]} />
        <ColorSwatch name="Blue Gray 500" value={colorTokens.blueGray[500]} />
        <ColorSwatch name="Blue Gray 600" value={colorTokens.blueGray[600]} />
        <ColorSwatch name="Blue Gray 700" value={colorTokens.blueGray[700]} />
        <ColorSwatch name="Blue Gray 800" value={colorTokens.blueGray[800]} />
        <ColorSwatch name="Blue Gray 900" value={colorTokens.blueGray[900]} />
      </div>
    </div>
  </div>
);
