import fs from 'node:fs';
import path from 'node:path';
const root=process.cwd(), out=path.join(root,'dist');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const pages=JSON.parse(read('content/pages.json'));
const live=process.env.MYBL_LIVE==='true';
const base='https://mindyourbodylab.nl';
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
fs.rmSync(out,{recursive:true,force:true}); fs.mkdirSync(out,{recursive:true}); fs.cpSync('assets',path.join(out,'assets'),{recursive:true});
const schema={ '@context':'https://schema.org','@type':'LocalBusiness',name:'Mind Your Body Lab',url:base,telephone:'+31634794790',email:'hello@mindyourbodylab.nl',address:{'@type':'PostalAddress',streetAddress:'Kennemerstraatweg 526',postalCode:'1851 NH',addressLocality:'Heiloo',addressCountry:'NL'}};
for(const p of pages){
 let header=read('templates/header.html').replace(`<a href="${p.route}">`,`<a href="${p.route}" aria-current="page">`);
 if(['/patienten/','/sport-performance/'].includes(p.route))header=header.replace('class="drop-toggle "','class="drop-toggle active"');
 const footer=read('templates/footer.html').replace('{{year}}',String(new Date().getFullYear()));
 let body=read('content/'+p.file).replaceAll('<img ','<img decoding="async" ');
 const canonical=base+p.route;
 const indexing=live&&!p.noindex;
 const head=`<!doctype html><html lang="nl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="${indexing?'index,follow':'noindex,nofollow'}"><meta name="description" content="${esc(p.description)}"><meta name="theme-color" content="#29225b"><title>${esc(p.title)}</title>${indexing?`<link rel="canonical" href="${canonical}">`:''}<meta property="og:type" content="website"><meta property="og:locale" content="nl_NL"><meta property="og:title" content="${esc(p.title)}"><meta property="og:description" content="${esc(p.description)}">${indexing?`<meta property="og:url" content="${canonical}"><meta property="og:image" content="${base}/assets/hero.webp">`:''}<link rel="stylesheet" href="/assets/style.css"><script defer src="/assets/main.js"></script><link rel="icon" type="image/webp" href="/assets/logo.webp">${p.route==='/'?`<script type="application/ld+json">${JSON.stringify(schema)}</script>`:''}</head><body>`;
 const filename=p.route==='/404.html'?'404.html':path.join(p.route.slice(1),'index.html'); const target=path.join(out,filename);fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,head+header+'<main id="main">'+body+'</main>'+footer+'</body></html>');
}
fs.writeFileSync(path.join(out,'robots.txt'),live?`User-agent: *\nAllow: /\nSitemap: ${base}/sitemap.xml\n`:'User-agent: *\nDisallow: /\n');
if(live)fs.writeFileSync(path.join(out,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.filter(p=>!p.noindex).map(p=>`<url><loc>${base+p.route}</loc></url>`).join('')}</urlset>`);
console.log(`Built ${pages.length} pages (${live?'live':'preview'} mode)`);
