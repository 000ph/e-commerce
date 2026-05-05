import { randomBytes } from "node:crypto";

export function createOrderNumber() {
  const timestamp = Date.now().toString(36).toUpperCase();
  const suffix = randomBytes(2).toString("hex").toUpperCase();

  return `EC-${timestamp}-${suffix}`;
}
