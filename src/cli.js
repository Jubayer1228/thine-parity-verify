#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { formatReport } from './stats.js';

const [cmd, file] = process.argv.slice(2);
if (cmd !== 'summarize' || !file) {
  console.error('Usage: node src/cli.js summarize <file.json>');
  process.exit(2);
}

const data = JSON.parse(readFileSync(file, 'utf8'));
console.log(formatReport(data));
process.exit(0);
