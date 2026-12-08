// Fades content up as it scrolls into view. Visible by default (no JS, old browsers, reduced motion);
// the effect is CSS scroll-driven animation, see .reveal in globals.css. `delay` is kept for old callers.
export default function Reveal({ children, className, as: Tag = 'div' }) {
  return <Tag className={className ? `reveal ${className}` : 'reveal'}>{children}</Tag>;
}
