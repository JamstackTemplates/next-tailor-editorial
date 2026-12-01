import { Fragment } from 'react';

interface WordmarkProps {
  name: string;
  className?: string;
}

/**
 * Renders the business name in Castoro Titling, setting any "&" in Castoro italic garnet.
 * Works cleanly for any name length, with or without an ampersand.
 */
export function Wordmark({ name, className = '' }: WordmarkProps) {
  if (!name.includes('&')) {
    return <span className={`font-display ${className}`}>{name}</span>;
  }

  const parts = name.split('&');
  return (
    <span className={`font-display ${className}`}>
      {parts.map((part, index) => (
        <Fragment key={index}>
          {part}
          {index < parts.length - 1 ? (
            <span className="font-serif italic text-primary">&amp;</span>
          ) : null}
        </Fragment>
      ))}
    </span>
  );
}
