import { useId } from "react";
import {
  Controller,
  type Control,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";

import { Textarea } from "@/components/ui/textarea";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { cn } from "@/lib/utils";
import { DisplayTextarea } from "./DisplayTextarea";

type FormTextareaProps<TFieldValues extends FieldValues> = {
  control: Control<TFieldValues>;
  name: FieldPath<TFieldValues>;
  label: string;
  placeholder?: string;
  required?: boolean;
  description?: string;
  disabled?: boolean;
  readOnly?: boolean;
  readOnlyEmptyText?: string;
  maxLength?: number;
  rows?: number;
  autoFocus?: boolean;
  className?: string;
};

export function FormTextarea<TFieldValues extends FieldValues>({
  control,
  name,
  label,
  placeholder,
  required = false,
  description,
  disabled,
  readOnly,
  readOnlyEmptyText,
  maxLength,
  rows = 5,
  autoFocus,
  className,
}: FormTextareaProps<TFieldValues>) {
  const uid = useId();
  const textareaId = `${uid}-${name}`;
  const descriptionId = `${textareaId}-description`;
  const errorId = `${textareaId}-error`;

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => {
        const hasError = fieldState.invalid;

        // En modo solo lectura se muestra el DisplayTextarea
        if (readOnly) {
          return (
            <DisplayTextarea
              label={label}
              value={field.value}
              readOnlyEmptyText={readOnlyEmptyText}
              description={description}
              rows={rows}
              className={className}
            />
          );
        }

        return (
          <Field data-invalid={hasError} className={className}>
            <FieldLabel htmlFor={textareaId}>
              {label}
              {required && (
                <span aria-hidden="true" className="text-destructive">
                  *
                </span>
              )}
            </FieldLabel>

            <Textarea
              {...field}
              id={textareaId}
              value={field.value ?? ""}
              placeholder={placeholder}
              disabled={disabled}
              maxLength={maxLength}
              rows={rows}
              autoFocus={autoFocus}
              required={required}
              aria-invalid={hasError}
              aria-describedby={
                hasError ? errorId : description ? descriptionId : undefined
              }
              className={cn(
                "resize-none field-sizing-fixed w-full",
                hasError && "border-destructive",
              )}
            />

            {description && !hasError && (
              <FieldDescription id={descriptionId}>
                {description}
              </FieldDescription>
            )}

            {hasError && (
              <FieldError id={errorId} errors={[fieldState.error]} />
            )}
          </Field>
        );
      }}
    />
  );
}
