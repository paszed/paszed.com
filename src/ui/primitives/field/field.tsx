import { cloneElement, useId, type ReactElement } from "react";
import { cn } from "@/lib/utils";

interface FieldProps {
  label: string;
  htmlFor?: string;
  children: ReactElement<{ id?: string }>;
  className?: string;
  length?: number;
  maxLength?: number;
  counterId?: string;
  error?: string;
  errorId?: string;
}

export function Field({
  label, htmlFor, children, className, length, maxLength, counterId, error, errorId,
}: FieldProps) {
  const generatedId = useId();
  const controlId = htmlFor ?? children.props.id ?? generatedId;
  const showCounter = length !== undefined && maxLength !== undefined;

  return (
    <div className={cn("ui-field", className)}>
      <div className="ui-field-heading">
        <label htmlFor={controlId} className="ui-field-label">
          {label}
        </label>
        {showCounter && (
          <span
            id={counterId}
            className="ui-field-counter"
            data-empty={length === 0}
            data-limit-reached={length >= maxLength}
          >
            {length} / {maxLength}
          </span>
        )}
      </div>
      {cloneElement(children, { id: controlId })}
      {error && (
        <span id={errorId} className="ui-field-error" role="status">
          {error}
        </span>
      )}
    </div>
  );
}
