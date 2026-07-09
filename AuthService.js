/**
 * ==========================================
 * PTMS v1.0
 * AuthService.gs
 * ==========================================
 */

const AUTH = {

  SHEET: "USERS"

};

/**
 * User Login
 */
function login(username, password) {

  username = String(username).trim();
  password = String(password).trim();

  if (!username || !password) {
    throw new Error("Username and Password are required.");
  }

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(AUTH.SHEET);

  if (!sheet) {
    throw new Error("USERS sheet not found.");
  }

  const data = sheet.getDataRange().getValues();

  if (data.length <= 1) {
    throw new Error("No users found.");
  }

  // Skip Header
  for (let i = 1; i < data.length; i++) {

    const row = data[i];

    const dbUsername = String(row[1]).trim();
    const dbPassword = String(row[2]).trim();
    const status = String(row[5]).trim();

    if (
      dbUsername === username &&
      dbPassword === password
    ) {

      if (status !== "Active") {
        throw new Error("User account is inactive.");
      }

      return {

        success: true,

        userId: row[0],

        username: row[1],

        name: row[3],

        role: row[4]

      };

    }

  }

  throw new Error("Invalid username or password.");



}

