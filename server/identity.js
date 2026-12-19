// Which saved character an OpenID Connect account owns.
// Characters of signed-in players are stored in world.json under `u:<id>`, where <id> is the provider's
// numeric user id written in decimal (the old cookie sign-in built the key from that number). The provider
// gives the same id as the `sub` claim, as a string, so the key does not change. Anything that is not a
// plain positive integer is refused rather than guessed: no leading zero, sign, space, decimal or exponent,
// and at most 15 digits so the number stays exact. Two different `sub` can thus never reach the same save.
const SUB = /^[1-9]\d{0,14}$/;

/** The numeric user id behind a `sub`, or null when the `sub` is not one. */
export function userIdOf(sub) {
  return typeof sub === 'string' && SUB.test(sub) ? Number(sub) : null;
}

/** Key of a signed-in player's character in the save (unchanged from the cookie sign-in). */
export const accountKey = (userId) => 'u:' + userId;

/**
 * What /api/me tells the browser. `accountHref` (the provider's account page, through /auth/account) is only
 * there for a signed-in player: a local network game has no account, so no link.
 */
export function meOf(viewer, accountHref) {
  return viewer ? { auth: true, pseudo: viewer.pseudo, admin: viewer.isAdmin, accountHref } : { auth: false };
}
