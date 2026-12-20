import type { ReactNode } from "react";

type RecoveryContentProps = {
  title: string;
  description: string;
  headingClassName: string;
  reference?: string;
  referenceLabel: string;
  children: ReactNode;
};

export function RecoveryContent({
  title,
  description,
  headingClassName,
  reference,
  referenceLabel,
  children,
}: RecoveryContentProps) {
  return (
    <>
      <h1 className={headingClassName}>{title}</h1>

      <p className="mt-4 max-w-lg text-base leading-7 text-fg-secondary">
        {description}
      </p>

      {reference && (
        <p className="mt-4 max-w-full break-all font-mono text-xs text-fg-secondary">
          {referenceLabel}: {reference}
        </p>
      )}

      <div className="mt-6 flex w-full max-w-sm flex-col justify-center gap-3 sm:w-auto sm:max-w-none sm:flex-row">
        {children}
      </div>
    </>
  );
}
