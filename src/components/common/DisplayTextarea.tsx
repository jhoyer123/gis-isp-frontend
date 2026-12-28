import { useId } from "react";
import { Field, FieldDescription, FieldTitle } from "@/components/ui/field";
import { cn } from "@/lib/utils";

type DisplayTextareaProps = {
  label: string;
  value?: string | number | null;
  readOnlyEmptyText?: string;
  description?: string;
  rows?: number;
  className?: string;
};

export function DisplayTextarea({
  label,
  value,
  readOnlyEmptyText = "—",
  description,
  rows = 5,
  className,
}: DisplayTextareaProps) {
  const uid = useId();
  const labelId = `${uid}-label`;

  const isEmpty =
    value === undefined || value === null || String(value).trim() === "";

  return (
    <Field className={className}>
      <FieldTitle id={labelId}>{label}</FieldTitle>

      <div
        aria-labelledby={labelId}
        style={{ minHeight: `calc(${rows}lh + 1rem)` }}
        className={cn(
          "w-full rounded-lg border border-input bg-transparent px-2.5 py-2 text-base text-muted-foreground md:text-sm",
          "cursor-default select-none whitespace-pre-wrap wrap-break-word",
          isEmpty && "italic",
        )}
      >
        {isEmpty ? readOnlyEmptyText : String(value)}
      </div>

      {description && <FieldDescription>{description}</FieldDescription>}
    </Field>
  );
}
