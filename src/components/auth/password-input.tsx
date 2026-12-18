"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useLanguage } from "@/components/providers/language-provider";

interface PasswordInputProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
  autoComplete: "current-password" | "new-password";
  invalid: boolean;
}

export function PasswordInput({
  id,
  value,
  onChange,
  autoComplete,
  invalid,
}: PasswordInputProps): React.JSX.Element {
  const [visible, setVisible] = useState<boolean>(false);
  const { t } = useLanguage();

  return (
    <div className="relative">
      <Input
        id={id}
        type={visible ? "text" : "password"}
        value={value}
        autoComplete={autoComplete}
        aria-invalid={invalid}
        className="pr-11"
        onChange={(event): void => onChange(event.target.value)}
      />
      <button
        type="button"
        onClick={(): void =>
          setVisible((current: boolean): boolean => !current)
        }
        aria-label={visible ? t("auth.hidePassword") : t("auth.showPassword")}
        className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-muted-foreground hover:text-foreground"
      >
        {visible ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
      </button>
    </div>
  );
}
