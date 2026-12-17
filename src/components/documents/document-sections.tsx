type DocumentSection = {
  readonly heading: string;
  readonly text: readonly string[];
  readonly bullets?: readonly string[];
};

type DocumentSectionsProps = {
  sections: readonly DocumentSection[];
};

export function DocumentSections({ sections }: DocumentSectionsProps) {
  return (
    <>
      {sections.map((section) => (
        <section key={section.heading}>
          <h2>{section.heading}</h2>
          {section.text.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {section.bullets && section.bullets.length > 0 && (
            <ul>
              {section.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </>
  );
}
