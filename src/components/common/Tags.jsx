import { useLanguage } from '../../i18n/LanguageContext.jsx';

/** A list of technology / skill chips. Items can be plain strings or { en, ar } objects. */
export default function Tags({ items, small = false, soft = false, label }) {
  const { pick } = useLanguage();
  const className = ['tags', small && 'tags--small', soft && 'tags--soft'].filter(Boolean).join(' ');
  return (
    <ul className={className} aria-label={label}>
      {items.map((item) => {
        const text = pick(item);
        return (
          <li className="tag" key={text} dir="auto">
            {text}
          </li>
        );
      })}
    </ul>
  );
}
