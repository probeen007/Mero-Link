// Small pure helpers shared by client and server code (kept apart from site.js so its long strings stay out of client bundles).
// Click counts are keyed by the URL as the browser normalises it.
export const normalizeUrl = (u) => { try { return new URL(u).href; } catch { return u; } };

// Up to two initials from a list of words; "YN" (your name) when there are none.
export const initialsOf = (words) => words.slice(0, 2).map((w) => Array.from(w)[0].toUpperCase()).join('') || 'YN';
