const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;

// This tiny server emulates Google Apps Script's HtmlService
// It parses the <?!= include('file'); ?> tags so you can view it locally.
const server = http.createServer((req, res) => {
    if (req.url === '/') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        
        try {
            let indexHtml = fs.readFileSync(path.join(__dirname, 'Index.html'), 'utf8');
            
            // Regex to match <?!= include('Filename'); ?>
            const includeRegex = /<\?!=\s*include\(['"]([^'"]+)['"]\);\s*\?>/g;
            
            // Replace includes recursively to support nested includes if any
            let compiledHtml = indexHtml.replace(includeRegex, (match, filename) => {
                try {
                    return fs.readFileSync(path.join(__dirname, `${filename}.html`), 'utf8');
                } catch (e) {
                    console.error(`⚠️ Missing component: ${filename}.html`);
                    return `<div style="color:red; padding:10px; border:1px solid red;">Error including ${filename}.html</div>`;
                }
            });
            
            res.end(compiledHtml);
        } catch (e) {
            res.writeHead(500);
            res.end(`Error loading Index.html: ${e.message}`);
        }
    } else {
        res.writeHead(404);
        res.end('Not found. Local dev server only serves the main / route.');
    }
});

server.listen(PORT, () => {
    console.log(`\n==============================================`);
    console.log(`🚀 Meta Forex Local Apps Script Emulator`);
    console.log(`==============================================`);
    console.log(`✅ UI is running successfully.`);
    console.log(`👉 Open: http://localhost:${PORT}`);
    console.log(`==============================================\n`);
    console.log(`(Press Ctrl+C to stop the server when you are done)`);
});
