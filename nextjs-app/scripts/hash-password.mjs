import crypto from 'node:crypto';
import bcrypt from 'bcryptjs';

if (process.argv.includes('--session-secret')) {
  console.log(`SESSION_SECRET=${crypto.randomBytes(48).toString('base64')}`);
  process.exit(0);
}

const stdin = process.stdin;
const stdout = process.stdout;
if (!stdin.isTTY) {
  console.error('Run this script interactively from a terminal.');
  process.exit(1);
}

stdout.write('Password (input hidden): ');
stdin.setRawMode(true);
stdin.resume();
stdin.setEncoding('utf8');
let password = '';

function finish() {
  stdin.setRawMode(false);
  stdin.pause();
  stdout.write('\n');
  if (!password) {
    console.error('Password cannot be empty.');
    process.exit(1);
  }
  bcrypt.hash(password, 12).then((hash) => {
    console.log(`ADMIN_PASSWORD_HASH_B64=${Buffer.from(hash, 'utf8').toString('base64')}`);
    console.log('Random SESSION_SECRET (48 bytes):');
    console.log(`SESSION_SECRET=${crypto.randomBytes(48).toString('base64')}`);
  }).catch((error) => {
    console.error(error instanceof Error ? error.message : 'Could not hash password');
    process.exit(1);
  });
}

stdin.on('data', (key) => {
  if (key === '\r' || key === '\n') return finish();
  if (key === '\u0003') process.exit(130);
  if (key === '\u007f' || key === '\b') {
    password = password.slice(0, -1);
  } else if (!key.includes('\u001b')) {
    password += key;
  }
});
