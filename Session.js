/**
 * ==========================================
 * PTMS v1.0
 * SessionService.gs
 * ==========================================
 */

const SESSION = {

  PREFIX: "PTMS_SESSION_",

  EXPIRY: 60 * 60 * 8 // 8 Hours

};

/**
 * Create Session
 */
function createSession(user) {

  const token = Utilities.getUuid();

  const cache = CacheService.getUserCache();

  cache.put(
    SESSION.PREFIX + token,
    JSON.stringify(user),
    SESSION.EXPIRY
  );

  return token;

}

/**
 * Get Current Session
 */
function getSession(token) {

  if (!token) return null;

  const cache = CacheService.getUserCache();

  const session = cache.get(
    SESSION.PREFIX + token
  );

  if (!session) return null;

  return JSON.parse(session);

}

/**
 * Delete Session
 */
function destroySession(token) {

  if (!token) return;

  CacheService
    .getUserCache()
    .remove(SESSION.PREFIX + token);

}

/**
 * Check Login
 */
function isLoggedIn(token) {

  return getSession(token) !== null;

}