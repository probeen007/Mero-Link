// Splits a sentence into words that rise in one after another as the block scrolls into view (CSS only, see .ml-word).
export default function Words({ text }) {
  return text.split(' ').map((w, i) => <span key={i}><span className="ml-word" style={{ '--i': i }}>{w}</span>{' '}</span>);
}
