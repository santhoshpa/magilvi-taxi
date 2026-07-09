/**
 * =====================================================
 * PTMS v1.0
 * IDGenerator.gs
 * Auto ID Generator (Counter Based)
 * =====================================================
 */

/**
 * Generate Auto ID
 *
 * @param {string} module
 * Example:
 * CUSTOMER
 * ENQUIRY
 * TRIP
 * DRIVER
 * VEHICLE
 * PROFIT
 * CASHBACK
 * USER
 * LOG
 *
 * @returns {string}
 */

function generateId(module) {

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(CONFIG.SHEETS.COUNTERS);

  if (!sheet) {
    throw new Error("Counters sheet not found.");
  }

  const data = sheet.getDataRange().getValues();

  const prefixMap = {
    CUSTOMER: CONFIG.PREFIX.CUSTOMER,
    ENQUIRY: CONFIG.PREFIX.ENQUIRY,
    TRIP: CONFIG.PREFIX.TRIP,
    DRIVER: CONFIG.PREFIX.DRIVER,
    VEHICLE: CONFIG.PREFIX.VEHICLE,
    PROFIT: CONFIG.PREFIX.PROFIT,
    CASHBACK: CONFIG.PREFIX.CASHBACK,
    USER: CONFIG.PREFIX.USER,
    LOG: CONFIG.PREFIX.LOG
  };

  const prefix = prefixMap[module];

  if (!prefix) {
    throw new Error("Invalid Module : " + module);
  }

  const year = Utilities.formatDate(
    new Date(),
    CONFIG.TIMEZONE,
    "yy"
  );

  for (let i = 1; i < data.length; i++) {

    const currentModule = data[i][0];

    if (currentModule === module) {

      let counter = Number(data[i][CONFIG.COUNTER_COL.MODULE - 1]);

      counter++;

      sheet.getRange(i + 1, 2).setValue(counter);

      return (
        prefix +
        year +
        Utilities.formatString("%05d", counter)
      );

    }

  }

  throw new Error(module + " Counter Not Found.");
  const lock = LockService.getScriptLock();
lock.waitLock(30000);

// Counter Update

lock.releaseLock();

}





