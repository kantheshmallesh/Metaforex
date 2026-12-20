// Database.gs

// The ID of your Google Sheet. Replace this with your actual Google Sheet ID.
const SPREADSHEET_ID = "YOUR_GOOGLE_SHEET_ID_HERE";

/**
 * Helper to get the active spreadsheet or auto-create one.
 */
function getDb() {
  if (SPREADSHEET_ID === "YOUR_GOOGLE_SHEET_ID_HERE") {
    // Auto-create a database if user didn't specify one
    const props = PropertiesService.getScriptProperties();
    let id = props.getProperty('AUTO_DB_ID');
    
    if (!id) {
       const newSs = SpreadsheetApp.create("Meta Forex Internal Database");
       id = newSs.getId();
       props.setProperty('AUTO_DB_ID', id);
       console.log("✅ Auto-created Database! URL: " + newSs.getUrl());
    }
    return SpreadsheetApp.openById(id);
  }
  return SpreadsheetApp.openById(SPREADSHEET_ID);
}

/**
 * Initializes the Database by creating required sheets and headers if they don't exist.
 * Run this once from the Apps Script Editor.
 */
function initializeDatabase() {
  const ss = getDb();
  
  const requiredSheets = [
    {
      name: "CompetitorRates",
      headers: ["Date", "Vendor", "Currency", "Buy", "Sell", "Timestamp"]
    },
    {
      name: "LiveRatesConfig",
      headers: ["Currency", "Margin Value", "Last Updated"]
    },
    {
      name: "Calculations",
      headers: ["Date", "Currency", "Amount", "Live Rate", "Your Min", "Your Max", "Competitor Buy", "Competitor Sell", "INR Value", "Decision"]
    },
    {
      name: "Invoices",
      headers: ["Invoice ID", "Customer", "Email", "Currency", "Amount", "Rate", "Transaction Charge", "Service Charge", "GST", "Total", "Date"]
    },
    {
      name: "DealLogs",
      headers: ["Date", "Customer Name", "Business", "Currency", "Amount", "Meta Rate", "Customer Rate", "Difference", "Commission", "GST", "Service Charge", "Total", "Files Attached"]
    }
  ];

  requiredSheets.forEach(sheetDef => {
    let sheet = ss.getSheetByName(sheetDef.name);
    if (!sheet) {
      sheet = ss.insertSheet(sheetDef.name);
      // Set headers
      sheet.getRange(1, 1, 1, sheetDef.headers.length).setValues([sheetDef.headers]);
      sheet.getRange(1, 1, 1, sheetDef.headers.length).setFontWeight("bold").setBackground("#f3f4f6");
      sheet.setFrozenRows(1);
    }
  });

  return "Database initialized successfully!";
}

/**
 * Reads data from a specific sheet.
 */
function getSheetData(sheetName) {
  const sheet = getDb().getSheetByName(sheetName);
  if (!sheet) return [];
  
  const data = sheet.getDataRange().getValues();
  if (data.length <= 1) return []; // Only headers or empty
  
  const headers = data[0];
  const rows = data.slice(1);
  
  return rows.map(row => {
    let obj = {};
    headers.forEach((header, index) => {
      obj[header] = row[index];
    });
    return obj;
  });
}
