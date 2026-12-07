// Tiny localStorage helpers shared by the milestone moments and the checklist.
// Everything is per page uri, and every read is guarded: storage can be blocked.
export const read = (key) => { try { return localStorage.getItem(key); } catch { return null; } };
export const write = (key, value) => { try { localStorage.setItem(key, value); } catch {} };

// Copy and share buttons call this. MilestoneToast listens for the event.
export function markShared(uri) {
  write(`ml.shared.${uri}`, '1');
  window.dispatchEvent(new CustomEvent('ml-shared'));
}

export const markThemePicked = (uri) => write(`ml.theme.${uri}`, '1');
