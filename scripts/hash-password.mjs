// Usage: node scripts/hash-password.mjs
// Asks for a password (hidden) and prints the line to paste into your env file.
import { randomBytes, scrypt } from 'node:crypto';
import { Writable } from 'node:stream';
import readline from 'node:readline';

function askHidden(question) {
  return new Promise((resolve) => {
    let muted = false;
    const output = new Writable({
      write(chunk, encoding, callback) {
        if (!muted) process.stdout.write(chunk, encoding);
        callback();
      },
    });
    const rl = readline.createInterface({ input: process.stdin, output, terminal: true });
    rl.question(question, (answer) => {
      rl.close();
      process.stdout.write('\n');
      resolve(answer);
    });
    muted = true;
    process.stdout.write(question);
  });
}

const password = await askHidden('New admin password: ');
if (password.length < 8) {
  console.error('Use at least 8 characters.');
  process.exit(1);
}

const salt = randomBytes(16);
scrypt(password, salt, 64, (error, key) => {
  if (error) throw error;
  console.log('\nAdd this line to .env.local (and to your hosting environment variables):\n');
  console.log(`ADMIN_PASSWORD_HASH=${salt.toString('hex')}:${key.toString('hex')}`);
});
