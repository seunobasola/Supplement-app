/** A highlighted callout. tone: 'info' | 'warning'. */
export default function Notice({ tone = 'info', title, children, as: Tag = 'aside' }) {
  return (
    <Tag className={`notice notice--${tone}`}>
      <span className="notice__icon" aria-hidden="true">
        {tone === 'warning' ? '!' : 'i'}
      </span>
      <div className="notice__body">
        {title && <p className="notice__title">{title}</p>}
        {children}
      </div>
    </Tag>
  );
}
