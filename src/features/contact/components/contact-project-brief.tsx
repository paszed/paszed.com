interface ContactProjectBriefProps {
  brief: string;
  title: string;
  instruction: string;
  removeLabel: string;
  onRemove: () => void;
}

export function ContactProjectBrief({
  brief,
  title,
  instruction,
  removeLabel,
  onRemove,
}: ContactProjectBriefProps) {
  return (
    <section className="my-4 min-w-0 rounded-sm border border-border bg-background p-4">
      <details>
        <summary className="cursor-pointer font-semibold text-fg">
          {title}
        </summary>
        <p className="mt-3 text-sm leading-6 text-fg-secondary">
          {instruction}
        </p>
        <textarea
          aria-label={title}
          readOnly
          value={brief}
          onFocus={(event) => event.target.select()}
          className="mt-3 h-56 w-full resize-none rounded-sm border border-border bg-surface p-3 text-sm leading-6 text-fg"
        />
      </details>
      <button
        type="button"
        onClick={onRemove}
        className="mt-3 text-sm text-fg-secondary underline underline-offset-4 hover:text-fg"
      >
        {removeLabel}
      </button>
    </section>
  );
}
