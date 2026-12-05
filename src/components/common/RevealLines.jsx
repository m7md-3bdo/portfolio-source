import Rich from './Rich.jsx';

/** Masked lines that slide up one after another (used for big headlines). */
export default function RevealLines({ lines }) {
  return lines.map((line, i) => (
    <span className="line" key={`${i}-${line}`} style={{ '--i': i }}>
      <span>
        <Rich text={line} />
      </span>{' '}
    </span>
  ));
}
