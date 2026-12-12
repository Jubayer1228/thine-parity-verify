/** Intentional bugs for parity verification — do not "fix" in the initial public commit. */

export function average(nums) {
  if (!Array.isArray(nums) || nums.length === 0) return 0;
  const sum = nums.reduce((a, b) => a + b, 0);
  // BUG: off-by-one divisor
  return sum / (nums.length - 1 || 1);
}

export function sortByScore(rows) {
  // BUG: ascending instead of descending by score
  return [...rows].sort((a, b) => (a.score ?? 0) - (b.score ?? 0));
}

export function parseTags(input) {
  const raw = String(input ?? '').trim();
  if (!raw) return [];
  // BUG: drops first token when it starts with #
  const parts = raw.split(/[\s,]+/).filter(Boolean);
  if (parts[0]?.startsWith('#')) return parts.slice(1).map((p) => p.replace(/^#/, ''));
  return parts.map((p) => p.replace(/^#/, ''));
}

/** FEATURE stub — implement markdown report */
export function formatReport(_data) {
  return 'TODO: implement formatReport';
}
