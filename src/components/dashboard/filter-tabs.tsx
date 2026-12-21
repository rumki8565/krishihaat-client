"use client";

import { Button } from "@/components/ui/button";

interface FilterOption<T extends string> {
  value: T;
  label: string;
}

interface FilterTabsProps<T extends string> {
  options: FilterOption<T>[];
  value: T;
  onChange: (value: T) => void;
  label: string;
}

export function FilterTabs<T extends string>({
  options,
  value,
  onChange,
  label,
}: FilterTabsProps<T>): React.JSX.Element {
  return (
    <div className="mb-5 flex flex-wrap gap-2" role="group" aria-label={label}>
      {options.map((option: FilterOption<T>) => (
        <Button
          key={option.value}
          type="button"
          size="sm"
          variant={value === option.value ? "default" : "outline"}
          aria-pressed={value === option.value}
          onClick={(): void => onChange(option.value)}
        >
          {option.label}
        </Button>
      ))}
    </div>
  );
}
