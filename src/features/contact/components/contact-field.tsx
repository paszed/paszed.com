import { useId, type InputHTMLAttributes } from "react";
import { Field } from "@/ui/primitives/field";
import { Input } from "@/ui/primitives/input";

interface ContactFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export function ContactField({ label, error, ...props }: ContactFieldProps) {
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
    >
      <Input
        {...props}
        id={fieldId}
        aria-invalid={error ? true : props["aria-invalid"]}
        aria-describedby={[props["aria-describedby"], props.maxLength !== undefined && counterId, error && errorId].filter(Boolean).join(" ") || undefined}
      />
    </Field>
  );
}
