/**
 * ============================================
 * PTMS v1.0 - Configuration
 * ============================================
 */

const CONFIG = {

  // Spreadsheet
  SPREADSHEET_ID: SpreadsheetApp.getActiveSpreadsheet().getId(),

  // Company
  COMPANY_NAME: "Magilvi Taxi",

  // Sheet Names
  SHEETS: {
    CUSTOMERS: "Customers",
    ENQUIRY: "Enquiry",
    TRIPS: "Trips",
    DRIVERS: "Drivers",
    VEHICLES: "Vehicles",
    PROFIT: "Profit",
    CASHBACK: "Cashback Ledger",
    USERS: "Users",
    SETTINGS: "Settings",
  COUNTERS: "Counters",
    LOGS: "Logs"
  },

  // ID Prefix
  PREFIX: {
    CUSTOMER: "CUST",
    ENQUIRY: "ENQ",
    TRIP: "TRP",
    DRIVER: "DRV",
    VEHICLE: "VEH",
    PROFIT: "PRF",
    CASHBACK: "CB",
    USER: "USR",
    LOG: "LOG"
  },

  // Date Formats
  DATE_FORMAT: "dd-MM-yyyy",
  TIME_FORMAT: "hh:mm a",
  DATETIME_FORMAT: "dd-MM-yyyy hh:mm a",

  // Time Zone
  TIMEZONE: "Asia/Kolkata",
  
  DEFAULT_CASHBACK_PERCENT: 5,

AUTO_WHATSAPP: false,




};

