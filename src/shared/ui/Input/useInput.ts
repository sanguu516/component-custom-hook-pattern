import { InputHTMLAttributes } from "react";

export interface UseInputProps extends InputHTMLAttributes<HTMLInputElement> {
  onClear?: () => void;
}

export const useInput = ({ onClear, ...props }: UseInputProps) => {
  return {
    inputProps: {
      ...props,
    },
    onClear,
  };
};
