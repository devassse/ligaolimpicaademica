// Só Node (rotas de API). Formato guardado em ADMIN_PASSWORD_HASH:  scrypt:<salt-hex>:<hash-hex>
// (sem "$", para não ser interpretado pelo docker compose no .env)
import { scryptSync, randomBytes, timingSafeEqual } from "node:crypto";

export function hashPassword(pw) {
  const salt = randomBytes(16);
  return `scrypt:${salt.toString("hex")}:${scryptSync(pw, salt, 64).toString("hex")}`;
}

export function checkPassword(pw, stored) {
  const [alg, saltHex, hashHex] = String(stored || "").split(":");
  if (alg !== "scrypt" || !saltHex || !hashHex) return false;
  const want = Buffer.from(hashHex, "hex");
  const got = scryptSync(pw, Buffer.from(saltHex, "hex"), want.length);
  return want.length === got.length && timingSafeEqual(want, got);
}
