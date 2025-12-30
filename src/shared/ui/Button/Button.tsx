import React from "react";
import { type VariantProps } from "class-variance-authority";
import { cn } from "@/shared/lib/utils";
import { buttonStyles } from "./Button.styles";
import { useButton, UseButtonProps } from "./useButton";

export interface ButtonProps
  extends UseButtonProps,
    VariantProps<typeof buttonStyles> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, isLoading, children, ...props }, ref) => {
    const { buttonProps } = useButton({ isLoading, ...props });

    return (
      <button
        ref={ref}
        className={cn(buttonStyles({ variant, size, className }))}
        {...buttonProps}
      >
        {isLoading ? "Loading..." : children}
      </button>
    );
  }
);

Button.displayName = "Button";
