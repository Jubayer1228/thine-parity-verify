import { test } from 'node:test';
import assert from 'node:assert/strict';
import { average, sortByScore, parseTags, formatReport } from '../src/stats.js';

test('average of [2,4,6] is 4', () => {
  assert.equal(average([2, 4, 6]), 4);
});

test('sortByScore ranks highest first', () => {
  const rows = [{ score: 1 }, { score: 9 }, { score: 5 }];
  assert.deepEqual(sortByScore(rows).map((r) => r.score), [9, 5, 1]);
});

test('parseTags keeps leading hash tag', () => {
  assert.deepEqual(parseTags('#core #api'), ['core', 'api']);
});

test('formatReport returns markdown with title and avg', () => {
  const md = formatReport({
    title: 'Weekly',
    rows: [{ name: 'a', score: 10 }, { name: 'b', score: 30 }],
  });
  assert.match(md, /# Weekly/);
  assert.match(md, /Average:\s*20/);
});
