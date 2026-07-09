/**
 * PTMS v1.0
 * Main.gs
 */

function doGet() {
  return HtmlService.createTemplateFromFile("App")
    .evaluate()
    .setTitle("Magilvi Taxi - PTMS")
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/**
 * Include HTML files
 */
function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}

function loadDashboard() {
  return HtmlService
    .createHtmlOutputFromFile("Dashboard")
    .getContent();
}