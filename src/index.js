import { average, sortByScore, parseTags, formatReport } from './stats.js';

export { average, sortByScore, parseTags, formatReport };

if (import.meta.url === `file://${process.argv[1]}`) {
  const sample = [
    { name: 'alpha', score: 10, tags: '#core #api' },
    { name: 'beta', score: 30, tags: '#ui' },
    { name: 'gamma', score: 20, tags: '#core' },
  ];
  console.log(JSON.stringify({
    avg: average(sample.map((r) => r.score)),
    ranked: sortByScore(sample),
    tags: parseTags('#core #api #ui'),
    report: formatReport({ title: 'Parity Sample', rows: sample }),
  }, null, 2));
}
