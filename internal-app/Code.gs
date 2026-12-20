// Code.gs

// The secret PIN to access the web app. Change this in production.
const APP_PIN = "Meta2026!";

/**
 * Serves the HTML web app
 */
function doGet(e) {
  // We use evaluate() to allow Apps Script tags like <?!= include('Filename'); ?>
  let html = HtmlService.createTemplateFromFile('Index')
    .evaluate()
    .setTitle('Meta Forex Internal Portal')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
  return html;
}

/**
 * Allows including separate HTML files inside Index.html
 */
function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}

/**
 * Feature 0: Validates the PIN entered by the user
 */
function validateLogin(pin) {
  if (pin === APP_PIN) {
    return { success: true };
  } else {
    return { success: false, message: "Invalid PIN. Access Denied." };
  }
}
