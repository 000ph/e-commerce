import {
  pbkdf2 as pbkdf2Callback,
  randomBytes,
  timingSafeEqual,
} from "node:crypto";
import { promisify } from "node:util";

const pbkdf2 = promisify(pbkdf2Callback);
const iterations = 210_000;
const keyLength = 64;
const digest = "sha512";

export async function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const hash = await pbkdf2(password, salt, iterations, keyLength, digest);

  return `pbkdf2$${iterations}$${salt}$${hash.toString("hex")}`;
}

export async function verifyPassword(password: string, storedHash: string) {
  const [algorithm, rawIterations, salt, hash] = storedHash.split("$");

  if (algorithm !== "pbkdf2" || !rawIterations || !salt || !hash) {
    return false;
  }

  const derived = await pbkdf2(
    password,
    salt,
    Number(rawIterations),
    Buffer.from(hash, "hex").length,
    digest,
  );
  const stored = Buffer.from(hash, "hex");

  return derived.length === stored.length && timingSafeEqual(derived, stored);
}
