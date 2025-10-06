import React, { useState } from "react";
import { Checkbox } from "../components/Checkbox";

export default {
  title: "Components/Checkbox",
  component: Checkbox,
};

export const Default = () => {
  const [checked, setChecked] = useState(false);
  return (
    <Checkbox
      label="Opção padrão"
      checked={checked}
      onChange={(e) => setChecked(e.target.checked)}
    />
  );
};

export const Checked = () => <Checkbox label="Selecionado" checked={true} />;

export const Disabled = () => <Checkbox label="Desabilitado" disabled />;

export const DisabledChecked = () => (
  <Checkbox label="Desabilitado e selecionado" checked disabled />
);
