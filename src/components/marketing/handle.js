import { initialsOf } from '@/libs/text';

// "mira-clay" -> { name: "Mira Clay", initials: "MC" }. Empty -> the placeholder name "Your name" and "YN".
export function whoFromHandle(handle) {
  const words = String(handle || '').split(/[-_]+/).filter(Boolean).slice(0, 4);
  return { name: words.map((w) => w[0].toUpperCase() + w.slice(1)).join(' '), initials: initialsOf(words) };
}
