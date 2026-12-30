const readline = require('node:readline/promises');
const { stdin, stdout } = require('node:process');
const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');
const { normalizeEmail, validatePassword } = require('../src/features/auth/validators/authValidators');
const { validateName } = require('../src/features/auth/validators/authValidators');
const Admin = require('../src/features/admin/models/Admin');

function promptHidden(question) {
  return new Promise((resolve, reject) => {
    if (!stdin.isTTY || typeof stdin.setRawMode !== 'function') {
      reject(new Error('Run this command from an interactive terminal to enter the admin password safely.'));
      return;
    }

    let value = '';
    const wasRaw = stdin.isRaw;
    stdin.setEncoding('utf8');
    const onData = (key) => {
      if (key === '\u0003') {
        cleanup();
        reject(new Error('Admin creation cancelled.'));
        return;
      }

      if (key === '\r' || key === '\n') {
        cleanup();
        stdout.write('\n');
        resolve(value);
        return;
      }

      if (key === '\u0008' || key === '\u007f') {
        value = value.slice(0, -1);
        return;
      }

      if (key >= ' ') {
        value += key;
      }
    };

    function cleanup() {
      stdin.removeListener('data', onData);
      stdin.setRawMode(wasRaw);
      stdin.pause();
    }

    stdout.write(question);
    stdin.setRawMode(true);
    stdin.resume();
    stdin.on('data', onData);
  });
}

async function createAdmin() {
  const prompts = readline.createInterface({ input: stdin, output: stdout });
  const nameInput = await prompts.question('Admin name: ');
  const emailInput = await prompts.question('Admin email: ');
  prompts.close();

  const name = validateName(nameInput);
  const email = normalizeEmail(emailInput);
  const password = validatePassword(await promptHidden('Admin password (input hidden): '));
  await mongoose.connect(process.env.MONGODB_URI);

  const existingAdmin = await Admin.exists({ email });
  if (existingAdmin) {
    throw new Error('An admin with this email already exists.');
  }

  const passwordHash = await bcrypt.hash(password, 12);
  await Admin.create({ name, email, passwordHash });
  console.log(`Admin account created for ${email}.`);
}

require('../src/config/env');
createAdmin()
  .catch((error) => {
    console.error('Unable to create admin:', error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }
  });
