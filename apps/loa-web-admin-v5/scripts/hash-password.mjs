// Uso:  npm run admin:hash -- "a-minha-palavra-passe"
import { hashPassword } from "../lib/password.js";

const pw = process.argv[2];
if (!pw || pw.length < 10) {
  console.error('Indique uma palavra-passe com 10+ caracteres:  npm run admin:hash -- "palavra-passe"');
  process.exit(1);
}
console.log(`ADMIN_PASSWORD_HASH=${hashPassword(pw)}`);
