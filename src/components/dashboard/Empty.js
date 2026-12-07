// Empty state with a print illustration and one clear action.
export default function Empty({ art, title, children, action }) {
  return (
    <div className="grid justify-items-center gap-1 rounded-panel border border-dashed border-line px-6 py-10 text-center">
      <div className="w-52 text-ink sm:w-60" aria-hidden>{art}</div>
      <h3 className="mt-2 font-display text-xl font-bold">{title}</h3>
      {children && <p className="max-w-sm text-sm text-muted">{children}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
