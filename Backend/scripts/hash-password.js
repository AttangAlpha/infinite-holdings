import bcrypt from "bcryptjs";

const password = process.argv[2];

if (!password) {
  console.error('Usage: npm run hash-password -- "yourPassword"');
  process.exit(1);
}

const hash = bcrypt.hashSync(password, 12);
console.log("\nAdd this to your .env file as ADMIN_PASSWORD_HASH:\n");
console.log(hash);
console.log("\n(Never commit the plaintext password anywhere — only this hash.)\n");
