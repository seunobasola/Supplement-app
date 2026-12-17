import Link from 'next/link';

/**
 * A highlighted callout. tone: 'info' | 'warning'.
 * With `href`, the whole callout becomes a link (the title is the link text,
 * and `linkLabel` is shown as a "read more" line).
 */
export default function Notice({ tone = 'info', title, children, as: Tag = 'aside', href, linkLabel }) {
  return (
    <Tag className={`notice notice--${tone}${href ? ' notice--link' : ''}`}>
      <span className="notice__icon" aria-hidden="true">
        {tone === 'warning' ? '!' : 'i'}
      </span>
      <div className="notice__body">
        {title && (
          <p className="notice__title">
            {href ? (
              <Link href={href} className="notice__link">
                {title}
                {linkLabel && <span className="visually-hidden">: {linkLabel.toLowerCase()}</span>}
              </Link>
            ) : (
              title
            )}
          </p>
        )}
        {children}
        {href && linkLabel && (
          <p className="notice__more" aria-hidden="true">
            <span className="more-text">{linkLabel}</span> <span className="arrow arrow--forward">→</span>
          </p>
        )}
      </div>
    </Tag>
  );
}
