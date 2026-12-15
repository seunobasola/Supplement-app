/** A button with retro styling. variant: 'primary' | 'secondary' | 'ghost'. */
export default function Button({ variant = 'primary', className = '', type = 'button', children, ...props }) {
  return (
    <button type={type} className={`btn btn--${variant} ${className}`.trim()} {...props}>
      {children}
    </button>
  );
}
