import 'dotenv/config';
import readline from 'node:readline';
import bcrypt from 'bcryptjs';
import prisma from '../src/config/prisma';

const TARGET_EMAIL = 'op@gmail.com';
const TARGET_NAME = 'Operations';
const TARGET_ROLE = 'OPERATIONS';

function promptLine(question: string): Promise<string> {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });
  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      rl.close();
      resolve(answer.trim());
    });
  });
}

function promptHidden(question: string): Promise<string> {
  return new Promise((resolve) => {
    process.stdout.write(question);
    const stdin = process.stdin;
    const wasRaw = stdin.isRaw;
    if (stdin.isTTY) {
      stdin.setRawMode(true);
    }
    stdin.resume();
    stdin.setEncoding('utf8');

    let value = '';
    const onData = (char: string) => {
      if (char === '\r' || char === '\n' || char === '\u0004') {
        if (stdin.isTTY) {
          stdin.setRawMode(Boolean(wasRaw));
        }
        stdin.pause();
        stdin.removeListener('data', onData);
        process.stdout.write('\n');
        resolve(value);
      } else if (char === '\u0003') {
        if (stdin.isTTY) {
          stdin.setRawMode(Boolean(wasRaw));
        }
        process.stdout.write('\n');
        process.exit(1);
      } else if (char === '\u007f' || char === '\b') {
        if (value.length > 0) {
          value = value.slice(0, -1);
        }
      } else {
        value += char;
      }
    };

    stdin.on('data', onData);
  });
}

async function main() {
  const dbUrl = process.env.DATABASE_URL;
  if (!dbUrl) {
    console.error('DATABASE_URL is not set.');
    process.exit(1);
  }

  let parsed: URL;
  try {
    parsed = new URL(dbUrl);
  } catch {
    console.error('DATABASE_URL is not a valid URL.');
    process.exit(1);
  }

  console.log(`Target database: host=${parsed.hostname}, db=${parsed.pathname}`);
  const confirm = await promptLine('Confirm this is a local/test database (yes/no): ');
  if (confirm.toLowerCase() !== 'yes' && confirm.toLowerCase() !== 'y') {
    console.log('Aborted. No database connection was made.');
    process.exit(0);
  }

  const password = await promptHidden(`Enter password for ${TARGET_EMAIL}: `);
  if (!password) {
    console.error('Password cannot be empty.');
    process.exit(1);
  }

  const existing = await prisma.user.findUnique({
    where: { email: TARGET_EMAIL },
  });

  if (existing) {
    console.log(`User ${TARGET_EMAIL} already exists. No changes made.`);
    return;
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const created = await prisma.user.create({
    data: {
      email: TARGET_EMAIL,
      name: TARGET_NAME,
      password: hashedPassword,
      role: TARGET_ROLE,
    },
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
    },
  });

  console.log('Created user:', created);
}

main()
  .catch((err) => {
    console.error('Failed to create user:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
