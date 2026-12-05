import { Fragment } from 'react';

/** Renders a string, turning *wrapped* parts into <em> accents. */
export default function Rich({ text }) {
  return String(text)
    .split('*')
    .map((part, i) => (i % 2 ? <em key={i}>{part}</em> : <Fragment key={i}>{part}</Fragment>));
}
