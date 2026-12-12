export function average(nums) {
  if (!Array.isArray(nums) || nums.length === 0) return 0;
  const sum = nums.reduce((a, b) => a + b, 0);
  return sum / nums.length;
}

export function sortByScore(rows) {
  return [...rows].sort((a, b) => (b.score ?? 0) - (a.score ?? 0));
}

export function parseTags(input) {
  const raw = String(input ?? '').trim();
  if (!raw) return [];
  const parts = raw.split(/[\s,]+/).filter(Boolean);
  return parts.map((p) => p.replace(/^#/, ''));
}

export function formatReport(data) {
  const title = data?.title ?? 'Report';
  const rows = data?.rows ?? [];
  const avg = average(rows.map((r) => r.score));
  const tags = rows.flatMap((r) => parseTags(r?.tags ?? ''));
  const lines = [`# ${title}`, ''];
  lines.push(`Average: ${avg}`);
  if (tags.length) {
    lines.push('');
    lines.push(`Tags: ${tags.join(', ')}`);
  }
  return lines.join('\n');
}
