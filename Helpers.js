/**
 * ============================================
 * PTMS v1.0
 * Helpers.gs
 * Common Helper Functions
 * ============================================
 */

/**
 * Returns active spreadsheet
 */
function getSpreadsheet() {
  return SpreadsheetApp.getActiveSpreadsheet();
}

/**
 * Returns sheet by name
 * @param {string} sheetName
 * @returns {GoogleAppsScript.Spreadsheet.Sheet}
 */
function getSheet(sheetName) {
  const sheet = getSpreadsheet().getSheetByName(sheetName);

  if (!sheet) {
    throw new Error("Sheet not found : " + sheetName);
  }

  return sheet;
}

/**
 * Current Date
 */
function getCurrentDate() {
  return Utilities.formatDate(
    new Date(),
    CONFIG.TIMEZONE,
    CONFIG.DATE_FORMAT
  );
}

/**
 * Current Time
 */
function getCurrentTime() {
  return Utilities.formatDate(
    new Date(),
    CONFIG.TIMEZONE,
    CONFIG.TIME_FORMAT
  );
}

/**
 * Current DateTime
 */
function getCurrentDateTime() {
  return Utilities.formatDate(
    new Date(),
    CONFIG.TIMEZONE,
    CONFIG.DATETIME_FORMAT
  );
}

/**
 * Check Empty
 */
function isBlank(value) {
  return value === null ||
         value === "" ||
         value === undefined;
}

/**
 * Convert Number
 */
function toNumber(value) {

  if (isBlank(value))
    return 0;

  return Number(value);
}

/**
 * Format Currency
 */
function formatCurrency(amount) {

  return APP.CURRENCY + " " + Number(amount).toFixed(2);

}

/**
 * Get Timestamp
 */
function getTimestamp() {
  return new Date().getTime();
}