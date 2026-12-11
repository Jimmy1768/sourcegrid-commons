// Whose cache entry or outbox entry this is: a short name made from the
// credential, never the credential itself, since AsyncStorage is not
// encrypted. "signed-out" when there is no credential.
//
// It is two 32-bit FNV-1a digests with different seeds. It keeps one person's
// entries apart from another's on one phone; it is not a security boundary,
// and the credential itself stays in the base's secure store.

function fnv1a(text: string, seed: number): string {
  let hash = seed >>> 0;
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return hash.toString(16).padStart(8, "0");
}

export function identityOf(token: string | null | undefined): string {
  if (!token) return "signed-out";
  return fnv1a(token, 0x811c9dc5) + fnv1a(token, 0x01234567);
}
