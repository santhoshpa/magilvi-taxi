/**
 * ============================================
 * PTMS v1.0 - Column Index
 * ============================================
 */

/* ==========================
   CUSTOMERS
========================== */

const CUSTOMER_COL = {
  CUSTOMER_ID: 1,
  CUSTOMER_NAME: 2,
  MOBILE: 3,
  ALT_MOBILE: 4,
  EMAIL: 5,
  ADDRESS: 6,
  FIRST_TRIP_DATE: 7,
  LAST_TRIP_DATE: 8,
  TOTAL_TRIPS: 9,
  TOTAL_BUSINESS: 10,
  WALLET_BALANCE: 11,
  LIFETIME_EARNED: 12,
  LIFETIME_REDEEMED: 13,
  STATUS: 14,
  CREATED_ON: 15,
  UPDATED_ON: 16
};


/* ==========================
   ENQUIRY
========================== */

const ENQUIRY_COL = {
  ENQUIRY_ID: 1,
  ENQUIRY_DATE: 2,
  TRIP_DATE: 3,
  REPORTING_TIME: 4,
  TRIP_DAYS: 5,
  CUSTOMER_ID: 6,
  CUSTOMER_NAME: 7,
  MOBILE: 8,
  PICKUP: 9,
  DROP: 10,
  TRIP_TYPE: 11,
  VEHICLE_TYPE: 12,
  PACKAGE: 13,
  ESTIMATED_KM: 14,
  ESTIMATED_FARE: 15,
  ADVANCE: 16,
  STATUS: 17,
  REMARKS: 18,
  CREATED_BY: 19,
  CREATED_ON: 20
};


/* ==========================
   TRIPS
========================== */

const TRIP_COL = {
  TRIP_ID: 1,
  ENQUIRY_ID: 2,
  CUSTOMER_ID: 3,
  TRIP_DATE: 4,
  REPORTING_TIME: 5,
  TRIP_DAYS: 6,
  CUSTOMER_NAME: 7,
  MOBILE: 8,
  PICKUP: 9,
  DROP: 10,
  TRIP_TYPE: 11,
  VEHICLE_TYPE: 12,
  PACKAGE: 13,
  ESTIMATED_KM: 14,
  FINAL_FARE: 15,
  ADVANCE: 16,
  CASHBACK_REDEEMED: 17,
  BALANCE: 18,
  DRIVER_ID: 19,
  DRIVER_NAME: 20,
  DRIVER_MOBILE: 21,
  VEHICLE_ID: 22,
  VEHICLE_NO: 23,
  VEHICLE_NAME: 24,
  TRIP_STATUS: 25,
  START_KM: 26,
  END_KM: 27,
  TOTAL_KM: 28,
  TRIP_START_TIME: 29,
  TRIP_END_TIME: 30,
  CUSTOMER_NOTES: 31,
  INTERNAL_NOTES: 32,
  CREATED_BY: 33,
  CREATED_ON: 34,
  UPDATED_ON: 35
};


/* ==========================
   DRIVERS
========================== */

const DRIVER_COL = {
  DRIVER_ID: 1,
  DRIVER_NAME: 2,
  MOBILE: 3,
  ALT_MOBILE: 4,
  ADDRESS: 5,
  AADHAAR: 6,
  LICENSE_NO: 7,
  LICENSE_EXPIRY: 8,
  DAILY_SALARY: 9,
  STATUS: 10,
  CURRENT_TRIP_ID: 11,
  JOINING_DATE: 12,
  NOTES: 13
};


/* ==========================
   VEHICLES
========================== */

const VEHICLE_COL = {
  VEHICLE_ID: 1,
  VEHICLE_NO: 2,
  VEHICLE_NAME: 3,
  VEHICLE_TYPE: 4,
  SEATING_CAPACITY: 5,
  OWNER_NAME: 6,
  OWNER_MOBILE: 7,
  INSURANCE_EXPIRY: 8,
  PERMIT_EXPIRY: 9,
  FC_EXPIRY: 10,
  TAX_EXPIRY: 11,
  POLLUTION_EXPIRY: 12,
  CURRENT_KM: 13,
  SERVICE_DUE_KM: 14,
  STATUS: 15,
  CURRENT_TRIP_ID: 16,
  NOTES: 17
};