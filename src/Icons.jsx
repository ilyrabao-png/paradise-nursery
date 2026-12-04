export function LeafIcon({ className = '' }) {
  return <svg className={className} viewBox="0 0 40 40" fill="none" aria-hidden="true"><path d="M31 8C16 6 8 16 13 25c6 10 22 3 18-17Z" fill="currentColor"/><path d="M8 33 25 15" stroke="var(--leaf-vein, #173d2c)" strokeWidth="2" strokeLinecap="round"/></svg>;
}

export function CartIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M5 7h14l1 14H4L5 7Z" strokeLinejoin="round"/><path d="M8 8V6a4 4 0 0 1 8 0v2" strokeLinecap="round"/></svg>;
}

export function TrashIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}
