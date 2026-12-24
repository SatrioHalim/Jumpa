"use client";

import { Eye, EyeSlash } from "@gravity-ui/icons";
import { Button, Input, Label, type InputProps } from "@heroui/react";
import { useId, useState } from "react";

import { cn } from "@/utils/cn";

interface PropTypes extends Omit<InputProps, "placeholder" | "className"> {
  label: string;
  className?: string;
  labelClassName?: string;
  // Opsional: kontrol show/hide password dari luar (mis. dari useRegister).
  // Kalau tidak diisi, komponen pakai state internalnya sendiri.
  isVisible?: boolean;
  onToggleVisible?: () => void;
}

// Input dengan label yang naik ke atas saat fokus / sudah terisi.
// Triknya: placeholder=" " supaya :placeholder-shown bisa dipakai untuk mendeteksi input kosong.
// Kalau type="password", otomatis muncul tombol mata untuk show/hide password.
const FloatingInput = (props: PropTypes) => {
  const {
    label,
    id,
    type,
    className,
    labelClassName,
    isVisible: isVisibleProp,
    onToggleVisible,
    ...rest
  } = props;
  const generatedId = useId();
  const inputId = id ?? generatedId;

  const isPassword = type === "password";
  const [internalVisible, setInternalVisible] = useState(false);
  const isControlled = isVisibleProp !== undefined;
  const isVisible = isControlled ? isVisibleProp : internalVisible;
  const handleToggle = () => {
    if (onToggleVisible) onToggleVisible();
    if (!isControlled) setInternalVisible((prev) => !prev);
  };
  const inputType = isPassword && isVisible ? "text" : type;

  return (
    <div className="relative w-full">
      <Input
        {...rest}
        id={inputId}
        type={inputType}
        placeholder=" "
        className={cn(
          "peer h-14 w-full px-3 pt-5 pb-1",
          isPassword && "pr-12",
          className,
        )}
      />
      <Label
        htmlFor={inputId}
        className={cn(
          "pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-sm text-muted transition-all duration-200",
          "peer-focus:top-2 peer-focus:translate-y-0 peer-focus:text-xs peer-focus:text-mint-deep",
          "peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:translate-y-0 peer-[:not(:placeholder-shown)]:text-xs",
          labelClassName,
        )}
      >
        {label}
      </Label>
      {isPassword && (
        <Button
          type="button"
          isIconOnly
          size="sm"
          variant="ghost"
          aria-label={isVisible ? "Hide password" : "Show password"}
          aria-controls={inputId}
          onPress={handleToggle}
          className="absolute top-1/2 right-2 -translate-y-1/2"
        >
          {isVisible ? (
            <EyeSlash className="size-4 pointer-events-none" />
          ) : (
            <Eye className="size-4 pointer-events-none" />
          )}
        </Button>
      )}
    </div>
  );
};

export default FloatingInput;
