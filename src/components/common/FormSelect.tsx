import { useId } from "react";
import {
  Controller,
  type Control,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";

import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { DisplayField } from "./DisplayField";

export type FormSelectOption = {
  value: string;
  label: string;
};

type FormSelectProps<TFieldValues extends FieldValues> = {
  control: Control<TFieldValues>;
  name: FieldPath<TFieldValues>;
  label: string;
  options: FormSelectOption[];
  placeholder?: string;
  required?: boolean;
  description?: string;
  disabled?: boolean;
  readOnly?: boolean;
  className?: string;
};

export function FormSelect<TFieldValues extends FieldValues>({
  control,
  name,
  label,
  options,
  placeholder = "Seleccionar...",
  required = false,
  description,
  disabled = false,
  readOnly = false,
  className,
}: FormSelectProps<TFieldValues>) {
  const uid = useId();
  const selectId = `${uid}-${name}`;
  const descriptionId = `${selectId}-description`;
  const errorId = `${selectId}-error`;

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => {
        const hasError = fieldState.invalid;

        const value =
          field.value === undefined || field.value === null
            ? ""
            : String(field.value);

        return (
          <Field data-invalid={hasError} className={className}>
            {readOnly ? (
              <DisplayField
                label={label}
                value={
                  options.find((option) => option.value === value)?.label ??
                  placeholder
                }
                description={description ? description : ""}
              />
            ) : (
              <>
                <FieldLabel htmlFor={selectId}>
                  {label}
                  {required && (
                    <span aria-hidden="true" className="text-destructive">
                      *
                    </span>
                  )}
                </FieldLabel>
                <Select
                  value={value}
                  onValueChange={field.onChange}
                  items={options}
                  disabled={disabled}
                >
                  <SelectTrigger
                    id={selectId}
                    aria-invalid={hasError}
                    aria-describedby={
                      hasError
                        ? errorId
                        : description
                          ? descriptionId
                          : undefined
                    }
                    className={cn(hasError && "border-destructive")}
                  >
                    <SelectValue placeholder={placeholder} />
                  </SelectTrigger>

                  <SelectContent>
                    <SelectGroup>
                      <SelectLabel>Roles</SelectLabel>
                      {options.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
                {description && !hasError && (
                  <FieldDescription id={descriptionId}>
                    {description}
                  </FieldDescription>
                )}

                {hasError && (
                  <FieldError id={errorId} errors={[fieldState.error]} />
                )}
              </>
            )}
          </Field>
        );
      }}
    />
  );
}
