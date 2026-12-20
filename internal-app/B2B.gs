// B2B.gs

const B2B_UPLOADS_FOLDER_ID = "YOUR_B2B_DRIVE_FOLDER_ID_HERE";

/**
 * Handles B2B Deal form submission, calculates totals, uploads renamed files to Drive, and sends the structured email.
 */
function processB2BDeal(data) {
  try {
    const amount = parseFloat(data.amount);
    const metaRate = parseFloat(data.metaRate);
    const customerRate = parseFloat(data.customerRate);
    const commission = parseFloat(data.commission) || 0;
    const gst = parseFloat(data.gst) || 0;
    const serviceCharge = parseFloat(data.serviceCharge) || 0;
    
    // 1. Calculations
    const difference = customerRate - metaRate;
    const baseAmount = amount * customerRate;
    const totalAmount = baseAmount + gst + serviceCharge;
    
    // 2. Handle File Uploads securely via DriveApp
    let uploadedFiles = [];
    let fileLinks = [];
    
    // Get or create the upload folder
    let uploadFolder;
    try {
       uploadFolder = DriveApp.getFolderById(B2B_UPLOADS_FOLDER_ID);
    } catch(e) {
       uploadFolder = DriveApp.getRootFolder(); // Fallback
    }
    
    // Create a specific subfolder for this deal
    const dealId = "B2B-" + new Date().getTime().toString().slice(-4);
    const customerFolder = uploadFolder.createFolder(`${data.customerName}_${dealId}`);

    // Helper to decode base64 and save to Drive
    const saveFile = (fileObj, exactName) => {
      if (!fileObj || !fileObj.base64) return null;
      
      const byteCharacters = Utilities.base64Decode(fileObj.base64);
      const blob = Utilities.newBlob(byteCharacters, fileObj.mimeType, exactName);
      const savedFile = customerFolder.createFile(blob);
      return {
        name: exactName,
        url: savedFile.getUrl(),
        blob: blob
      };
    };

    // The document schema
    let docs = [
      { obj: data.panCard, baseName: "PanCard" },
      { obj: data.visa, baseName: "Visa" }, // Optional
      { obj: data.airTicket, baseName: "AirTicket" }
    ];

    if (data.passport && Array.isArray(data.passport)) {
        data.passport.forEach((p, index) => {
            docs.push({ obj: p, baseName: `Passport_Part_${index + 1}` });
        });
    }

    // Process and rename each uploaded document
    docs.forEach(doc => {
       if (doc.obj && doc.obj.base64) {
          // Keep original extension (e.g. .jpg, .pdf)
          let ext = doc.obj.filename.split('.').pop() || "pdf";
          let exactName = `${doc.baseName}.${ext}`; 
          
          let saved = saveFile(doc.obj, exactName);
          if (saved) {
             uploadedFiles.push(saved.blob);
             fileLinks.push(`${exactName}: ${saved.url}`);
          }
       }
    });

    // 3. Construct the exact Email Template requested
    const emailHtml = `
      <div style="font-family: 'Helvetica Neue', Arial, sans-serif; color: #1f2937; max-width: 600px; line-height: 1.6;">
        <p>Dear Partner,</p>
        <p>Please confirm <strong>${amount} ${data.currency}</strong>, working as below.</p>
        
        <table style="width: 100%; border-collapse: collapse; margin-top: 20px; margin-bottom: 20px;">
          <tr><td style="padding: 6px 0; border-bottom: 1px solid #f3f4f6;">Name:</td><td style="padding: 6px 0; border-bottom: 1px solid #f3f4f6;"><strong>${data.customerName}</strong></td></tr>
          <tr><td style="padding: 6px 0; border-bottom: 1px solid #f3f4f6;">Currency:</td><td style="padding: 6px 0; border-bottom: 1px solid #f3f4f6;"><strong>${data.currency} ${amount}</strong></td></tr>
          <tr><td style="padding: 6px 0; border-bottom: 1px solid #f3f4f6;">Prithvi rate:</td><td style="padding: 6px 0; border-bottom: 1px solid #f3f4f6;"><strong>${metaRate}</strong></td></tr>
          <tr><td style="padding: 6px 0; border-bottom: 1px solid #f3f4f6;">Meta rate:</td><td style="padding: 6px 0; border-bottom: 1px solid #f3f4f6;"><strong>${customerRate}</strong></td></tr>
          <tr><td style="padding: 6px 0; border-bottom: 1px solid #f3f4f6;">Difference:</td><td style="padding: 6px 0; border-bottom: 1px solid #f3f4f6;"><strong>${difference.toFixed(4)}</strong></td></tr>
          <tr><td style="padding: 6px 0; border-bottom: 1px solid #f3f4f6;">Commission:</td><td style="padding: 6px 0; border-bottom: 1px solid #f3f4f6;"><strong>Rs ${commission}</strong></td></tr>
        </table>
        
        <p style="background: #f8fafc; padding: 15px; border-radius: 6px; border: 1px solid #e5e7eb;">
          Total Amount = ${baseAmount.toFixed(2)} + ${gst} [GST] + ${serviceCharge} [Service Charge] <br>
          <strong style="font-size: 16px; display: block; margin-top: 8px;">= ₹${totalAmount.toFixed(2)}</strong>
        </p>
        
        <p style="margin-top: 20px;">Payment will be done soon.</p>
      </div>
    `;

    // 4. Send Email
    if (typeof MailApp !== "undefined") {
      MailApp.sendEmail({
        to: INTERNAL_EMAIL, // Adjust to specific partner email if needed
        subject: `Confirm Deal - ${data.customerName} - ${amount} ${data.currency}`,
        htmlBody: emailHtml,
        attachments: uploadedFiles 
      });
    }

    // 5. Log to Database
    const ss = getDb();
    const dealSheet = ss.getSheetByName("DealLogs");
    if(dealSheet) {
      dealSheet.appendRow([
        new Date(),
        data.customerName,
        data.businessName,
        data.currency,
        amount,
        metaRate,
        customerRate,
        difference,
        commission,
        gst,
        serviceCharge,
        totalAmount,
        fileLinks.join("\n") 
      ]);
    }
    
    return {
      success: true,
      message: `Deal processed successfully. Documents renamed and uploaded.`
    };

  } catch (e) {
    return { success: false, message: e.message };
  }
}
