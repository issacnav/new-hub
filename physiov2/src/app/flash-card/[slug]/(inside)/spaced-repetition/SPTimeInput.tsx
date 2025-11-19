"use client";

import { Paragraph } from "@/components/Native/Paragraph/Paragraph";
import { useCallback, useEffect, useState } from "react";
interface SPTimeInputProps {
  variant: "veryHard" | "hard" | "medium" | "easy";
  amountError?: string;
  unitError?: string;
}

const labelMap = {
  veryHard: "Very Hard",
  hard: "Hard",
  medium: "Medium",
  easy: "Easy",
};

const unitOptions = {
  minutes: {
    min: 1,
    max: 60,
  },
  hours: {
    min: 1,
    max: 24,
  },
  day: {
    min: 1,
    max: 365,
  },
  week: {
    min: 1,
    max: 52,
  },
  month: {
    min: 1,
    max: 12,
  },
};
export const SPTimeInput = ({
  variant,
  amountError,
  unitError,
}: SPTimeInputProps) => {
  const label = labelMap[variant];
  const [unit, setUnit] = useState<keyof typeof unitOptions>("minutes");
  const [min, setMin] = useState(unitOptions[unit].min);
  const [max, setMax] = useState(unitOptions[unit].max);

  const [amount, setAmount] = useState<number | string>(min);

  const handleAmountChange = useCallback(
    (e: { target: { value: string } }) => {
      const newAmount = parseInt(e.target.value);
      if (isNaN(newAmount)) {
        setAmount(e.target.value);
        return;
      }

      if (newAmount < min) {
        setAmount(min);
      }

      if (newAmount > max) {
        setAmount(max);
      }

      if (newAmount >= min && newAmount <= max) {
        setAmount(newAmount);
      }
    },
    [min, max],
  );

  const handleUnitChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newUnit = e.target.value as keyof typeof unitOptions;
    setUnit(newUnit);
  };

  const resetMinMax = useCallback(
    () =>
      handleAmountChange({
        target: {
          value: amount.toString(),
        },
      }),
    [amount, handleAmountChange],
  );

  useEffect(() => {
    setMin(unitOptions[unit].min);
    setMax(unitOptions[unit].max);
    resetMinMax();
  }, [unit, resetMinMax]);

  return (
    <div className="flex flex-col">
      <div className="flex items-center justify-between">
        <Paragraph>
          <label htmlFor={`${variant}Amount`}>{label}</label>
          <label htmlFor={`${variant}Unit`} className="hidden">
            {label}
          </label>
        </Paragraph>
        <div className="flex gap-[11px]">
          <input
            type="text"
            name={`${variant}Amount`}
            id={`${variant}Amount`}
            value={amount}
            onChange={handleAmountChange}
            className="bare-input w-[51px] text-center"
          />
          <select
            name={`${variant}Unit`}
            id={`${variant}Unit`}
            className="min-w-[180px]"
            defaultValue={Object.keys(unitOptions)[0]}
            onChange={handleUnitChange}
          >
            {Object.keys(unitOptions).map((unit) => {
              return (
                <option key={unit} value={unit}>
                  {unit}
                </option>
              );
            })}
          </select>
        </div>
      </div>

      {(amountError || unitError) && (
        <Paragraph textColor="text-red-500" textSize="text-xs">
          {amountError || unitError}
        </Paragraph>
      )}
    </div>
  );
};
