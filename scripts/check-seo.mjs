// SEO consistency check for this static site; requires Node.js 18+.
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = dirname(dirname(fileURLToPath(import.meta.url)));
function walk(dir) {
  return readdirSync(dir, { withFileTypes: true })
    .filter(entry => !entry.name.startsWith('.'))
    .flatMap(entry => entry.isDirectory() ? walk(join(dir, entry.name)) : [relative(root, join(dir, entry.name)).replaceAll('\\', '/')]);
}
function checkSeo(files, treePaths) {
  const fail=[]; let pages=0; const canonicals=[],entities={};
  const expect=(ok,message)=>{if(!ok)fail.push(message);};
  const base="https://www.altstadtapartments-dinkelsbuehl.de/";
  const attrs=t=>Object.fromEntries([...t.matchAll(/([\w:-]+)="([^"]*)"/g)].map(m=>[m[1],m[2].replaceAll("&amp;","&")]));
  const tags=(s,name)=>[...s.matchAll(new RegExp("<"+name+"\\b[^>]*>","g"))].map(m=>attrs(m[0]));
  const plain=s=>s.replace(/<[^>]*>/g,"").replaceAll("&amp;","&").replace(/\s+/g," ").trim();
  const resolve=(p,ref)=>{
    let a=(p.slice(0,p.lastIndexOf("/")+1)+ref.split(/[?#]/)[0]).split("/"),b=[];
    for(const x of a)if(x==="..")b.pop();else if(x&&x!==".")b.push(x);
    let r=b.join("/");if(!r||ref.split(/[?#]/)[0].endsWith("/")) r+=(r?"/":"")+"index.html";
    return r;
  };
  for(const [p,s] of Object.entries(files)) {
    if(!p.endsWith(".html"))continue;
    expect(!s.includes("https://altstadtapartments-dinkelsbuehl.de/"),p+": old hostname");
    for(const m of s.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
      const ref=m[1];if(/^(?:[a-z]+:|\/\/|#)/i.test(ref))continue;
      expect(treePaths.includes(resolve(p,ref)),p+": missing asset/link "+ref);
    }
    for(const im of tags(s,"img")) {
      expect("alt" in im,p+": missing alt");
      expect(im.width&&im.height,p+": missing dimensions "+im.src);
    }
    const styles=tags(s,"link").filter(a=>a.rel==="stylesheet").map(a=>a.href);
    if(styles.some(h=>h.endsWith("style.css")))expect(["part1","part2","part34","style"].every((n,i)=>styles[i]?.endsWith(n+".css")),p+": CSS order");
    if(!p.endsWith("index.html"))continue;
    expect((s.match(/<h1(?:\s|>)/g)||[]).length===1,p+": H1 count");
    const metas=tags(s,"meta"),links=tags(s,"link");
    const robots=metas.find(a=>a.name==="robots")?.content;
    if(p.includes("buchung-erfolgreich/")) {expect(robots?.includes("noindex"),p+": noindex removed");continue;}
    pages++;
    const canonical=links.find(a=>a.rel==="canonical")?.href;
    expect(canonical===base+p.replace(/index.html$/,""),p+": canonical");
    canonicals.push(canonical);
    expect(metas.find(a=>a.property==="og:url")?.content===canonical,p+": OG URL");
    expect(Boolean(metas.find(a=>a.name==="description")?.content),p+": meta description");
    expect(Boolean(metas.find(a=>a.name==="twitter:card")?.content),p+": Twitter");
    for(const a of links.filter(a=>a.hreflang))expect(a.href.startsWith(base),p+": hreflang host");
    const scripts=[...s.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
    expect(scripts.length===1,p+": JSON-LD script count");
    const graph=JSON.parse(scripts[0][1])["@graph"];
    expect(graph.every(n=>n["@id"]),p+": missing entity ID");
    expect(new Set(graph.map(n=>n["@id"])).size===graph.length,p+": duplicate entity");
    expect(!scripts[0][1].includes("aggregateRating"),p+": third-party aggregateRating");
    expect(!/googletagmanager|google-analytics|gtag\(/.test(s),p+": unsolicited tracking");
    for(const n of graph.filter(n=>["Apartment","LodgingBusiness","Organization"].includes(n["@type"]))) {
      expect(n.address?.streetAddress&&n.address.postalCode,p+": incomplete address "+n["@type"]);
      const encoded=JSON.stringify(n); if(entities[n["@id"]])expect(entities[n["@id"]]===encoded,p+": inconsistent entity "+n["@id"]);else entities[n["@id"]]=encoded;
    }
    for(const n of graph.filter(n=>n["@type"]==="Apartment")) {
      expect(n.sameAs[0].startsWith("https://www.booking.com/"),p+": missing booking profile");
      expect(s.includes(n.potentialAction.target.replaceAll("&","&amp;")) || ["index.html","en/index.html"].includes(p),p+": reservation action differs from visible booking link");
    }
    const home=["index.html","en/index.html"].includes(p);
    if(!home) {
      const breadcrumb=graph.find(n=>n["@type"]==="BreadcrumbList");
      expect(breadcrumb?.itemListElement.at(-1).item===canonical,p+": breadcrumb URL");
      const visible=s.match(/<span aria-current="page">([\s\S]*?)<\/span>/)?.[1];
      expect(breadcrumb?.itemListElement.at(-1).name===plain(visible||""),p+": breadcrumb name");
    } else {
      const faq=graph.find(n=>n["@type"]==="FAQPage");
      const visible=[...s.matchAll(/<details\b[^>]*>([\s\S]*?)<\/details>/g)];
      expect(faq?.mainEntity.length===6&&visible.length===6,p+": FAQ count");
      visible.forEach((m,i)=>{
        const question=plain(m[1].match(/<summary>([\s\S]*?)<\/summary>/)[1].replace(/<span aria-hidden="true">[\s\S]*?<\/span>/g,""));
        expect(question===faq.mainEntity[i].name&&plain(m[1].match(/<p>([\s\S]*?)<\/p>/)[1])===faq.mainEntity[i].acceptedAnswer.text,p+": FAQ mismatch");
      });
      expect(s.includes("67 "+(p.startsWith("en/")?"guest reviews":"Gästebewertungen"))&&s.includes("63 "+(p.startsWith("en/")?"guest reviews":"Gästebewertungen")),p+": stale counts");
    }
  }
  const sitemap=[...files["sitemap.xml"].matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
  expect(sitemap.length===pages&&new Set(sitemap).size===pages&&canonicals.every(c=>sitemap.includes(c)),"Sitemap inconsistent");
  expect(files["robots.txt"].includes(base+"sitemap.xml"),"robots sitemap URL");
  expect(!files["assets/css/style.css"].includes("@import"),"CSS import chain");
  return {pages,failures:fail,passed:!fail.length};
}
const paths = walk(root);
const files = Object.fromEntries(paths.filter(p => p.endsWith('.html') || ['sitemap.xml','robots.txt','assets/css/style.css'].includes(p))
  .map(p => [p, readFileSync(join(root, p), 'utf8')]));
const result = checkSeo(files, paths);
if (!result.passed) {
  console.error(result.failures.join('\n'));
  process.exitCode = 1;
} else {
  console.log('PASS: ' + result.pages + ' indexable pages; metadata, structured data, FAQs, breadcrumbs, links, CSS order, noindex and sitemap.');
}
