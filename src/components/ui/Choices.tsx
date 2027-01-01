"use client";

import * as RadioGroup from "@radix-ui/react-radio-group";
import * as Checkbox from "@radix-ui/react-checkbox";
import { Check } from "./icons";

const styles = {
  brief:
    "rounded-full border border-[#73897e] px-4 py-[9px] text-[15px] font-[650] hover:bg-(--sage) data-[state=checked]:border-(--green) data-[state=checked]:bg-(--green) data-[state=checked]:text-white",
  profile:
    "rounded-[14px] border-2 border-[#807595] bg-white px-[15px] py-[9px] font-bold hover:bg-[#eeeaff] data-[state=checked]:border-(--purple) data-[state=checked]:bg-[#eae4ff]",
};

export function Choices<T extends string | number>({
  label,
  options,
  value,
  onChange,
  variant,
  format,
}: {
  label: string;
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
  format?: (value: T) => string;
  variant: keyof typeof styles;
}) {
  return (
    <RadioGroup.Root
      aria-label={label}
      className="flex flex-wrap gap-2.5"
      value={String(value)}
      onValueChange={(next) => {
        const selected = options.find((option) => String(option) === next);
        if (selected !== undefined) onChange(selected);
      }}
    >
      {options.map((option) => (
        <RadioGroup.Item
          data-ui=""
          key={format ? format(option) : option}
          value={String(option)}
          className={`inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 ${styles[variant]}`}
        >
          <RadioGroup.Indicator>
            <Check aria-hidden width={16} height={16} />
          </RadioGroup.Indicator>
          {format ? format(option) : option}
        </RadioGroup.Item>
      ))}
    </RadioGroup.Root>
  );
}

export function CheckOption({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <Checkbox.Root
      data-ui=""
      checked={checked}
      onCheckedChange={(next) => onChange(next === true)}
      className="group inline-flex min-h-11 cursor-pointer items-center gap-2.5 rounded-md"
    >
      <span className="grid size-5.5 shrink-0 place-items-center rounded border-2 border-(--purple) bg-white group-data-[state=checked]:bg-(--purple) group-data-[state=checked]:text-white">
        <Checkbox.Indicator>
          <Check aria-hidden width={16} height={16} strokeWidth={3} />
        </Checkbox.Indicator>
      </span>
      {label}
    </Checkbox.Root>
  );
}
