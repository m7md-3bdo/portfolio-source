/** Decorative code snippet — a playful, honest summary of what Mohamed focuses on. */
export default function CodeCard() {
  return (
    <pre className="code-card reveal" aria-hidden="true" dir="ltr">
      <code>
        <span className="c-k">const</span> <span className="c-v">mohamed</span> = {'{'}
        {'\n  '}
        <span className="c-p">role</span>: <span className="c-s">'frontend developer'</span>,{'\n  '}
        <span className="c-p">cares</span>: [<span className="c-s">'layout'</span>, <span className="c-s">'spacing'</span>,{' '}
        <span className="c-s">'ux'</span>],{'\n  '}
        <span className="c-p">stack</span>: [<span className="c-s">'react'</span>, <span className="c-s">'vite'</span>],{'\n'}
        {'};'}
        <span className="caret" />
      </code>
    </pre>
  );
}
