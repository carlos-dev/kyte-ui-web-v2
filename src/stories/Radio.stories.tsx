import React, { useState } from "react";
import { Radio } from "../components/Radio";

export default {
  title: "Components/Radio",
  component: Radio,
};

export const Default = () => {
  const [checked, setChecked] = useState(false);
  return (
    <Radio
      label="Opção padrão"
      checked={checked}
      onChange={(e) => setChecked(e.target.checked)}
    />
  );
};

export const Checked = () => <Radio label="Selecionado" checked={true} />;

export const Disabled = () => <Radio label="Desabilitado" disabled />;

export const DisabledChecked = () => (
  <Radio label="Desabilitado e selecionado" checked disabled />
);
