import { useId, type TextareaHTMLAttributes } from "react";
import { Field } from "@/ui/primitives/field";
import { Textarea } from "@/ui/primitives/textarea";

interface ContactTextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
}

export function ContactTextarea({ label, error, ...props }: ContactTextareaProps) {
  const counterId = useId();
  const errorId = counterId + "-error";
  const fieldId = props.id ?? counterId + "-control";
  const length = String(props.value ?? "").length;

  return (
    <Field
      label={label}
      htmlFor={fieldId}
      length={length}
      maxLength={props.maxLength}
      counterId={counterId}
      error={error}
      errorId={errorId}
      className="h-full"
    >
      <Textarea
        {...props}
        id={fieldId}
        aria-invalid={error ? true : props["aria-invalid"]}
        limitBlankLines
        className="flex-1"
        aria-describedby={[props["aria-describedby"], props.maxLength !== undefined && counterId, error && errorId].filter(Boolean).join(" ") || undefined}
      />
    </Field>
  );
}
