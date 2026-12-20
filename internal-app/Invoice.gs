// Invoice.gs

const INVOICE_TEMPLATE_ID = "YOUR_EXCEL_TEMPLATE_SHEET_ID_HERE";
const INVOICE_FOLDER_ID = "YOUR_GOOGLE_DRIVE_FOLDER_ID_HERE";
const INTERNAL_EMAIL = "exchange@metaforex.in";

/**
 * Handles generating the invoice, calculating tiered GST, and sending the email.
 * Called from frontend.
 */
function generateInvoice(data) {
  try {
    const amount = parseFloat(data.amount);
    const rate = parseFloat(data.rate);
    const txCharge = parseFloat(data.transactionCharge) || 0;
    const serviceCharge = parseFloat(data.serviceCharge) || 0;
    
    // 1. Core Calculations
    const baseAmount = amount * rate;
    
    // 2. Tiered GST Logic (First 1L = 0.18%, >1L = 0.09%)
    let gstAmount = 0;
    if (baseAmount <= 100000) {
      gstAmount = baseAmount * 0.0018; 
    } else {
      const tier1 = 100000 * 0.0018; // 180
      const tier2 = (baseAmount - 100000) * 0.0009; 
      gstAmount = tier1 + tier2;
    }
    
    // 3. Totals and Rounding
    const exactTotal = baseAmount + txCharge + serviceCharge + gstAmount;
    const finalTotal = Math.round(exactTotal); // Standard rounding: >=0.5 rounds up
    
    const invoiceId = "MFX-" + new Date().getTime().toString().slice(-5);
    const dateStr = new Date().toLocaleDateString('en-IN');

    // 4. Generate PDF from Template
    let pdfBlob;
    if (INVOICE_TEMPLATE_ID === "YOUR_EXCEL_TEMPLATE_SHEET_ID_HERE") {
       // Mock for local testing before user sets their actual template ID
       pdfBlob = Utilities.newBlob(`Dummy PDF Invoice\n\nID: ${invoiceId}\nTotal: ${finalTotal}`, "application/pdf", invoiceId + ".pdf");
    } else {
       pdfBlob = createPdfFromTemplate(INVOICE_TEMPLATE_ID, {
           "{{InvoiceId}}": invoiceId,
           "{{Date}}": dateStr,
           "{{Customer}}": data.customerName,
           "{{Currency}}": data.currency,
           "{{Amount}}": amount.toString(),
           "{{Rate}}": rate.toString(),
           "{{BaseAmount}}": baseAmount.toFixed(2),
           "{{TxCharge}}": txCharge.toFixed(2),
           "{{ServiceCharge}}": serviceCharge.toFixed(2),
           "{{GST}}": gstAmount.toFixed(2),
           "{{Total}}": finalTotal.toString()
       });
    }

    // 5. Email Routing Logic
    let toEmail = INTERNAL_EMAIL;
    let ccEmail = "";
    
    if (data.customerEmail && data.customerEmail.trim() !== "") {
      toEmail = data.customerEmail.trim();
      ccEmail = INTERNAL_EMAIL; // CC internal team if going to customer
    }
    
    const subject = `Invoice ${invoiceId} - Meta Forex`;
    const body = `Dear ${data.customerName},\n\nPlease find attached your invoice ${invoiceId}.\n\nTotal Amount: ₹${finalTotal}\n\nThank you,\nMeta Forex`;
    
    // We wrap this in a check for local dev testing where MailApp might not be authorized yet
    if (typeof MailApp !== "undefined") {
      MailApp.sendEmail({
        to: toEmail,
        cc: ccEmail,
        subject: subject,
        body: body,
        attachments: [pdfBlob]
      });
    }
    
    // 6. Log to Database Sheet
    const ss = getDb();
    const invSheet = ss.getSheetByName("Invoices");
    if(invSheet) {
        invSheet.appendRow([
          invoiceId,
          data.customerName,
          data.customerEmail || "N/A",
          data.currency,
          amount,
          rate,
          txCharge,
          serviceCharge,
          gstAmount,
          finalTotal,
          new Date()
        ]);
    }
    
    return {
      success: true,
      invoiceId: invoiceId,
      total: finalTotal,
      message: `Invoice generated and emailed to ${toEmail}`
    };

  } catch (e) {
    return { success: false, message: e.message };
  }
}

/**
 * Duplicates template sheet, replaces variables, exports as PDF, and saves to Drive.
 */
function createPdfFromTemplate(templateId, replacementMap) {
  const templateFile = DriveApp.getFileById(templateId);
  const tempFolder = DriveApp.getFolderById(INVOICE_FOLDER_ID);
  
  // Make a temporary copy
  const tempFile = templateFile.makeCopy(`Temp_Invoice`, tempFolder);
  const tempId = tempFile.getId();
  
  // Replace variables in the copy
  const ss = SpreadsheetApp.openById(tempId);
  const sheet = ss.getSheets()[0];
  const range = sheet.getDataRange();
  
  const rangeValues = range.getValues();
  for (let r = 0; r < rangeValues.length; r++) {
    for (let c = 0; c < rangeValues[r].length; c++) {
      let cellValue = rangeValues[r][c];
      if (typeof cellValue === "string") {
        for (const [key, value] of Object.entries(replacementMap)) {
          if (cellValue.includes(key)) {
             rangeValues[r][c] = cellValue.replace(key, value);
          }
        }
      }
    }
  }
  range.setValues(rangeValues);
  SpreadsheetApp.flush(); 
  
  // Export as PDF via URL fetch trick
  const url = `https://docs.google.com/spreadsheets/d/${tempId}/export?format=pdf&portrait=true&fitw=true`;
  const token = ScriptApp.getOAuthToken();
  const response = UrlFetchApp.fetch(url, { headers: { 'Authorization': 'Bearer ' + token } });
  const pdfBlob = response.getBlob().setName(`Invoice_${replacementMap["{{InvoiceId}}"]}.pdf`);
  
  // Save PDF to Drive folder permanently, then delete the temp Google Sheet
  tempFolder.createFile(pdfBlob);
  DriveApp.getFileById(tempId).setTrashed(true);
  
  return pdfBlob;
}
