/** Arrow icon. "up-right" mirrors automatically in RTL via CSS. */
export default function ArrowIcon({ direction = 'up-right' }) {
  if (direction === 'down') {
    return (
      <svg className="icon icon--down" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 4v16m0 0-6-6m6 6 6-6" />
      </svg>
    );
  }
  return (
    <svg className="icon icon--arrow" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}
