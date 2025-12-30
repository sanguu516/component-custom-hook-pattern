import React from "react";
import { cn } from "@/shared/lib/utils";
import { inputStyles } from "./Input.styles";
import { useInput, UseInputProps } from "./useInput";

export interface InputProps extends UseInputProps {}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    const { inputProps } = useInput(props);

    return (
      <input
        type={type}
        className={cn(inputStyles(), className)}
        ref={ref}
        {...inputProps}
      />
    );
  }
);

Input.displayName = "Input";
