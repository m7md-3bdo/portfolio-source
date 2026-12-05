import ArrowIcon from './ArrowIcon.jsx';

export default function ExternalLink({ href, children, className = 'link-arrow' }) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      <span>{children}</span>
      <ArrowIcon />
    </a>
  );
}
