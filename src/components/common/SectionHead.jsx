/** Numbered editorial section label with a hairline rule. */
export default function SectionHead({ num, id, children, as: Tag = 'h2' }) {
  return (
    <header className="section-head reveal">
      <span className="section-head__num mono">{num}</span>
      <Tag className="section-head__label" id={id}>
        {children}
      </Tag>
      <span className="section-head__rule" aria-hidden="true" />
    </header>
  );
}
