#!/usr/bin/env node
/** FEATURE: implement `summarize <file.json>` using formatReport + fixed stats. */
import { readFileSync } from 'node:fs';

const [cmd, file] = process.argv.slice(2);
if (cmd !== 'summarize' || !file) {
  console.error('Usage: node src/cli.js summarize <file.json>');
  process.exit(2);
}

const data = JSON.parse(readFileSync(file, 'utf8'));
console.log('TODO: summarize', data?.title ?? file);
process.exit(1);
