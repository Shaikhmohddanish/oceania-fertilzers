import { createHash, timingSafeEqual } from "node:crypto";

type Credentials = { user?: string; password?: string };

function sameSecret(a: string, b: string): boolean {
  // Hash first so the comparison runs on equal-length buffers.
  return timingSafeEqual(createHash("sha256").update(a).digest(), createHash("sha256").update(b).digest());
}

/** HTTP Basic credentials check for the private review site. Fails closed. */
export function isAuthorized(header: string | null, expected: Credentials): boolean {
  if (!expected.user || !expected.password) return false;
  if (!header?.startsWith("Basic ")) return false;

  const decoded = Buffer.from(header.slice("Basic ".length), "base64").toString("utf8");
  const separator = decoded.indexOf(":");
  if (separator < 0) return false;

  const userMatches = sameSecret(decoded.slice(0, separator), expected.user);
  const passwordMatches = sameSecret(decoded.slice(separator + 1), expected.password);
  return userMatches && passwordMatches;
}
