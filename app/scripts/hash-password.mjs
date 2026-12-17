#!/usr/bin/env node
// Generates the values for ADMIN_PASSWORD_HASH_B64 and SESSION_SECRET.
//   node scripts/hash-password.mjs            -> asks for a password, prints ADMIN_PASSWORD_HASH_B64
//   node scripts/hash-password.mjs --secret   -> prints a random SESSION_SECRET
// The password is never passed on the command line (so it stays out of shell history).
import bcrypt from 'bcryptjs';
import { randomBytes } from 'node:crypto';
import readline from 'node:readline';

if (process.argv.includes('--secret')) {
  console.log(`SESSION_SECRET=${randomBytes(48).toString('base64url')}`);
  process.exit(0);
}

// One readline interface for both prompts (works in a terminal and with piped input).
let lines = null; // used only when input is piped
let rl = null;
if (process.stdin.isTTY) {
  rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
  rl._writeToOutput = (text) => {
    // Show the question, hide what is typed.
    if (text.includes('password: ')) process.stdout.write(text);
  };
} else {
  let data = '';
  for await (const chunk of process.stdin) data += chunk;
  lines = data.split(/\r?\n/);
}

function ask(question) {
  if (lines) return Promise.resolve(lines.shift() ?? '');
  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      process.stdout.write('\n');
      resolve(answer);
    });
  });
}

const password = await ask('Admin password: ');
if (password.length < 12) {
  console.error('Use at least 12 characters (a long passphrase is best).');
  process.exit(1);
}
const confirm = await ask('Repeat password: ');
if (confirm !== password) {
  console.error('Passwords do not match.');
  process.exit(1);
}
rl?.close();

const hash = await bcrypt.hash(password, 12);
console.log('\nAdd this to your environment variables (base64 avoids "$" expansion problems):\n');
console.log(`ADMIN_PASSWORD_HASH_B64=${Buffer.from(hash, 'utf8').toString('base64')}`);
