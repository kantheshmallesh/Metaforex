const http = require('http');
const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');
const PORT = 9000;
const DIST_DIR = path.join(__dirname, 'dist');
const baseRoutes = ['/','/about','/contact','/services','/forex/exchange','/forex/cards','/forex/remittance','/travel/air-ticketing','/travel/passport','/travel/visa','/travel/attestation','/travel/insurance','/insights','/terms','/privacy','/rbi-guidelines'];
function getBlogRoutes() {
  try {
    const content = fs.readFileSync(path.join(__dirname,'src','pages','Blog','BlogData.jsx'),'utf-8');
    return [...content.matchAll(/slug:\s*'([^']+)'/g)].map(m=>`/insights/${m[1]}`);
  } catch { return []; }
}
const routes = [...baseRoutes, ...getBlogRoutes()];
const MIME={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.json':'application/json','.geojson':'application/json','.txt':'text/plain','.xml':'application/xml','.webmanifest':'application/manifest+json'};
// Snapshot the Vite shell before any route overwrites dist/index.html.
// Serving the prerendered homepage as the shell for later routes baked
// homepage meta tags into every other page (duplicate robots/OG/DC tags).
const SHELL = fs.readFileSync(path.join(DIST_DIR,'index.html'));
function startServer(){
  return http.createServer((req,res)=>{
    const urlPath=decodeURIComponent(req.url.split('?')[0]);
    const filePath=path.join(DIST_DIR,urlPath);
    if(urlPath!=='/'&&filePath.startsWith(DIST_DIR)&&fs.existsSync(filePath)&&fs.statSync(filePath).isFile()){
      res.writeHead(200,{'Content-Type':MIME[path.extname(filePath)]||'application/octet-stream'});
      res.end(fs.readFileSync(filePath));
      return;
    }
    res.writeHead(200,{'Content-Type':'text/html'});
    res.end(SHELL);
  }).listen(PORT,'127.0.0.1');
}
function dedupeKeepLast(html,re,keyFn){
  const matches=[...html.matchAll(re)];
  if(matches.length<=1) return html;
  const lastIndex=new Map();
  matches.forEach((m,i)=>lastIndex.set(keyFn(m[0]),i));
  let seen=-1;
  return html.replace(re,(m)=>{seen+=1;return lastIndex.get(keyFn(m))===seen?m:'';});
}
function cleanHtml(html,route){
  // Remove ad-network injections if any tag fired despite request blocking.
  // The intended GTM loader and the Google Ads gtag.js tag in index.html
  // must be preserved; stripping gtag.js left an orphaned Ads config.
  html=html.replace(/<script[^>]+src="https?:\/\/[^"]*(?:doubleclick|googleadservices)[^"]*"[^>]*><\/script>/gi,'');
  // The GTM inline loader inserts a gtm.js script element during prerender.
  // Baking it in would load GTM twice on the real page (loader + baked tag).
  html=html.replace(/<script[^>]+src="https:\/\/www\.googletagmanager\.com\/gtm\.js[^"]*"[^>]*><\/script>/gi,'');
  html=html.replace(/<script[^>]*>[\s\S]*?localhost:9000[\s\S]*?<\/script>/gi,'');
  html=html.replace(/<iframe[^>]+src="https?:\/\/[^"]*(?:doubleclick)[^"]*"[^>]*>[\s\S]*?<\/iframe>/gi,'');
  // One title (Helmet mutates the shell title in place).
  html=dedupeKeepLast(html,/<title[^>]*>[\s\S]*?<\/title>/gi,()=>'title');
  // One meta per name/property, keeping the page-specific (last) value.
  html=dedupeKeepLast(html,/<meta[^>]+(?:name|property)="[^"]+"[^>]*>/gi,
    (tag)=>(tag.match(/(?:name|property)="([^"]+)"/)||[])[1]||tag);
  // One canonical and one alternate per hreflang.
  html=dedupeKeepLast(html,/<link[^>]+rel="(?:canonical|alternate)"[^>]*>/gi,
    (tag)=>{const rel=(tag.match(/rel="([^"]+)"/)||[])[1];const lang=(tag.match(/hreflang="([^"]+)"/i)||[])[1]||'';return `${rel}:${lang}`;});
  // No duplicate modulepreload/stylesheet asset links.
  html=dedupeKeepLast(html,/<link[^>]+rel="(?:modulepreload|stylesheet)"[^>]*>/gi,
    (tag)=>(tag.match(/href="([^"]+)"/)||[])[1]||tag);
  // No byte-identical JSON-LD blocks.
  html=dedupeKeepLast(html,/<script type="application\/ld\+json">[\s\S]*?<\/script>/gi,(tag)=>tag);
  if(route==='/404'){
    if(/<title[^>]*>[\s\S]*?<\/title>/i.test(html)) html=html.replace(/<title[^>]*>[\s\S]*?<\/title>/i,'<title>Page Not Found | Meta Forex</title>');
    else html=html.replace('</head>','<title>Page Not Found | Meta Forex</title></head>');
    if(/<meta[^>]+name="description"[^>]*>/i.test(html)) html=html.replace(/<meta[^>]+name="description"[^>]*>/i,'<meta name="description" content="The page you requested could not be found. Browse Meta Forex currency exchange, forex cards, remittance and travel services in Bengaluru.">');
    else html=html.replace('</head>','<meta name="description" content="The page you requested could not be found. Browse Meta Forex currency exchange, forex cards, remittance and travel services in Bengaluru."></head>');
    html=html.replace(/<link[^>]+rel="canonical"[^>]*>/gi,'');
    html=html.replace(/<meta[^>]+property="og:url"[^>]*>/gi,'');
    if(/name="robots"/.test(html)) html=html.replace(/<meta[^>]+name="robots"[^>]*>/i,'<meta name="robots" content="noindex, follow">');
    else html=html.replace('</head>','<meta name="robots" content="noindex, follow"></head>');
  } else {
    // Exactly one self-canonical.
    const canonical=`https://metaforex.in${route==='/'?'':route}`;
    if(!/rel="canonical"/.test(html)) html=html.replace('</head>',`<link rel="canonical" href="${canonical}"></head>`);
    else html=html.replace(/<link[^>]+rel="canonical"[^>]*>/i,`<link rel="canonical" href="${canonical}">`);
  }
  // Mark Helmet-managed head tags so react-helmet-async adopts them on the
  // client instead of appending a second canonical/robots/OG set.
  html=html.replace(/<title(?![^>]*data-rh)/i,'<title data-rh="true"');
  html=html.replace(/<meta(?![^>]*data-rh)([^>]+(?:name|property)="[^"]+"[^>]*)>/gi,(m,attrs)=>{
    if(/name="(?:viewport|theme-color)"/.test(attrs)) return m;
    return `<meta data-rh="true"${attrs}>`;
  });
  html=html.replace(/<link(?![^>]*data-rh)([^>]+rel="(?:canonical|alternate)"[^>]*)>/gi,'<link data-rh="true"$1>');
  html=html.replace(/<script type="application\/ld\+json">/gi,'<script data-rh="true" type="application/ld+json">');
  return html;
}
(async()=>{
  const server=startServer();
  let browser;
  try{
    browser=await puppeteer.launch({headless:'new',args:['--no-sandbox','--enable-unsafe-swiftshader']});
    const page=await browser.newPage();
    await page.setRequestInterception(true);
    page.on('request',(req)=>{
      const url=req.url();
      // Block all external requests during prerender: tags, fonts, rate APIs.
      if(url.startsWith(`http://127.0.0.1:${PORT}`)||url.startsWith('data:')||url.startsWith('blob:')) req.continue();
      else req.abort();
    });
    for(const route of routes){
      await page.goto(`http://127.0.0.1:${PORT}${route}`,{waitUntil:'domcontentloaded',timeout:20000});
      // Wait for real page content, not a fixed delay: lazy routes can
      // otherwise prerender as the loading fallback.
      await page.waitForFunction(()=>document.querySelector('h1')&&document.body.innerText.length>500,{timeout:10000}).catch(()=>{});
      await new Promise(r=>setTimeout(r,400));
      const html=cleanHtml(await page.content(),route);
      const out=route==='/'?path.join(DIST_DIR,'index.html'):path.join(DIST_DIR,route,'index.html');
      fs.mkdirSync(path.dirname(out),{recursive:true});
      fs.writeFileSync(out,html,'utf-8');
      console.log(`prerendered ${route}`);
    }
    await page.goto(`http://127.0.0.1:${PORT}/this-page-does-not-exist`,{waitUntil:'domcontentloaded',timeout:20000});
    await page.waitForFunction(()=>document.querySelector('h1'),{timeout:10000}).catch(()=>{});
    await new Promise(r=>setTimeout(r,400));
    const nf=cleanHtml(await page.content(),'/404');
    fs.writeFileSync(path.join(DIST_DIR,'404.html'),nf,'utf-8');
    console.log(`prerendered ${routes.length} routes + 404.html`);
  }catch(err){console.error('Prerendering Error:',err);process.exitCode=1;}
  finally{if(browser)await browser.close();server.close();}
})();
