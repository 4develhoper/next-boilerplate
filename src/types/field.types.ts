import type { ComponentProps, ComponentPropsWithoutRef, InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from "react";

type FieldFrameProps = {
  label: ReactNode;
  children: ReactNode;
  hint?: ReactNode;
  labelClassName?: string;
  contentClassName?: string;
  className?: string;
};

type THintProps = ComponentPropsWithoutRef<"p">;
type TLabelProps = ComponentPropsWithoutRef<"label">;
type TInputProps = InputHTMLAttributes<HTMLInputElement>;
type TTextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement>;
type TSelectProps = ComponentProps<"select">;
type TCheckboxProps = Omit<TInputProps, "type">;
type TRadioProps = Omit<TInputProps, "type">;

type CheckboxOption = {
  label: ReactNode;
  hint?: ReactNode;
  inputProps?: TCheckboxProps;
};

type RadioOption = {
  label: ReactNode;
  hint?: ReactNode;
  inputProps?: TRadioProps;
};

type CheckboxGroupProps = {
  options: CheckboxOption[];
  className?: string;
  itemClassName?: string;
};

type RadioGroupProps = {
  options: RadioOption[];
  className?: string;
  itemClassName?: string;
};

export type { CheckboxGroupProps, CheckboxOption, FieldFrameProps, RadioGroupProps, RadioOption, TCheckboxProps, THintProps, TInputProps, TLabelProps, TRadioProps, TSelectProps, TTextareaProps };
