import { ButtonHTMLAttributes } from "react";

export interface UseButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  isLoading?: boolean;
}

export const useButton = ({
  isLoading,
  disabled,
  onClick,
  ...props
}: UseButtonProps) => {
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (isLoading || disabled) {
      e.preventDefault();
      return;
    }
    onClick?.(e);
  };

  return {
    buttonProps: {
      ...props,
      disabled: disabled || isLoading,
      onClick: handleClick,
    },
    isLoading,
  };
};
