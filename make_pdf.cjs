const fs = require('fs');
const PDFDocument = require('pdfkit');

// We exported a 12000 x 3000 PNG. We set the PDF size to match exactly.
const doc = new PDFDocument({
    size: [12000, 3000],
    margin: 0
});

doc.pipe(fs.createWriteStream('images/logo_transparent_fixed.pdf'));

// Add the high-res PNG to the PDF
doc.image('images/logo_huge.png', 0, 0, { width: 12000, height: 3000 });

doc.end();

console.log('Successfully created logo_transparent_fixed.pdf');
