/**
 * ============================================
 * PTMS v1.0
 * Logger.gs
 * ============================================
 */

/**
 * Write activity log
 *
 * @param {string} module
 * @param {string} action
 * @param {string} referenceId
 * @param {string} description
 * @param {string} user
 */
function writeLog(module, action, referenceId, description, user) {

  const sheet = getSheet(CONFIG.SHEETS.LOGS);

  const logId = generateId("LOG");

  sheet.appendRow([
    logId,
    getCurrentDateTime(),
    user || "System",
    module,
    action,
    referenceId,
    description
  ]);

}