import { useId } from "react";
import { Field, FieldDescription, FieldTitle } from "@/components/ui/field";
import { cn } from "@/lib/utils";

type DisplayFieldProps = {
  label: string;
  value?: string | number | null;
  readOnlyEmptyText?: string;
  description?: string;
  className?: string;
};

export function DisplayField({
  label,
  value,
  readOnlyEmptyText = "—",
  description,
  className,
}: DisplayFieldProps) {
  const uid = useId();
  const labelId = `${uid}-label`;

  const isEmpty =
    value === undefined || value === null || String(value).trim() === "";

  return (
    <Field className={className}>
      <FieldTitle id={labelId}>{label}</FieldTitle>

      <div
        aria-labelledby={labelId}
        className={cn(
          "flex min-h-8 w-full min-w-0 items-center rounded-lg border border-input bg-transparent px-2.5 py-1 text-base text-muted-foreground md:text-sm",
          "cursor-default select-none wrap-break-word",
          isEmpty && "italic",
        )}
      >
        {isEmpty ? readOnlyEmptyText : String(value)}
      </div>

      {description && <FieldDescription>{description}</FieldDescription>}
    </Field>
  );
}
