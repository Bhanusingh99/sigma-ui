"use client";

import { useState } from "react";
import { NumberInput } from "../../items/number-input/component/number-input";

export function BasicNumberInput() {
  const [value, setValue] = useState<number | null>(null);
  return (
    <NumberInput
      placeholder="Age"
      value={value}
      onChange={setValue}
      className="w-[250px]"
    />
  );
}
