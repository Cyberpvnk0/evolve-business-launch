import {mkdir,readFile,writeFile,cp} from "node:fs/promises";
import {offer,preview,proof,setupCopy} from "./src/offer.mjs";
import {curriculum,journey,questions,services,launch} from "./src/content.mjs";
const dist=new URL("./dist/",import.meta.url),src=new URL("./src/",import.meta.url);
await mkdir(dist,{recursive:true});
await cp(new URL("./assets/",import.meta.url),new URL("assets/",dist),{recursive:true});
const write=(name,value)=>writeFile(new URL(name,dist),value);
const read=name=>readFile(new URL(name,src),"utf8");
const [setupLabel,setup]=setupCopy(offer);
const title="Start a Credit Repair & Funding Business | Evolve Business Launch";
const desc="Explore white-label fulfillment, practical business training, sales systems, and launch support for your own credit repair and funding business.";
const brand='<a href="index.html" class="brand"><i class="mark" aria-hidden="true"><b></b><b></b><b></b></i><span>EVOLVE<small>BUSINESS LAUNCH</small></span></a>';
const html=(title,body,script=true)=>'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow,noarchive"><meta name="theme-color" content="#0d1021"><meta name="description" content="'+desc+'"><title>'+title+'</title><link rel="stylesheet" href="style.css"><link rel="icon" href="icon.svg"></head><body>'+body+(script?'<script src="app.js" defer></script>':'')+'</body></html>';
const sub=(heading,body)=>'<main class="subpage"><div class="wrap">'+brand+'<h1>'+heading+'</h1>'+body+'<p><a class="text-link" href="index.html">Back to Evolve Business Launch</a></p></div></main>';
const accordion=([label,body])=>'<details><summary>'+label+'</summary><p>'+body+'</p></details>';
function booking(entry){return '<div class="booking" tabindex="-1" data-entry="'+entry+'" data-consultant="'+preview.consultant+'" data-duration="'+preview.duration+'"><span class="badge">Calendar preview</span><h3>Example consultations</h3><p>Enable JavaScript to try the local booking demonstration.</p></div>'}
const galleryCopy={
  credit:["Credit repair results","Before & after","A published comparison needs authorized, redacted evidence, comparable dates, the provider, bureau, and score model."],
  funding:["Funding results","Funding evidence","An authorized record identifies the provider, period, and exactly what was approved, made available, or disbursed."],
  partner:["Partner business videos","Partner video","An authorized partner recording needs captions, a transcript, permission, and context for any outcome discussed."]
};
function gallery(kind){const [title,label,context]=galleryCopy[kind];return '<div class="gallery" data-kind="'+kind+'" data-context="'+context+'"><div class="gallery-head"><h3>'+title+'</h3><div class="controls"><span class="counter">1 / 10</span><button class="round prev" aria-label="Previous '+title+'">‹</button><button class="round next" aria-label="Next '+title+'">›</button></div></div><div class="rail">'+proof[kind].slice(0,10).map((r,i)=>{const name=label+' '+String(i+1).padStart(2,"0");return '<button class="tile" data-id="'+r.id+'" data-title="'+name+'"><span class="tile-art" aria-hidden="true"><i></i><i></i></span><strong>'+name+'</strong><small>Placeholder · View context</small></button>'}).join("")+'</div></div>'}
const groups=[
 ["fulfillment","Your brand and service delivery","Offer the agreed services under your brand. Learn when a customer is ready for the contracted team and what to include in the handoff."],
 ["systems",setupLabel,setup],
 ["training","Training and creative resources","Practice the service explanation and sales call. Use scripts and operating checklists, and turn real customer questions into ad concepts."]
];
const blocks={phone:preview.displayPhone,setupLabel,setupCopy:setup,booking:booking("landing"),galleries:Object.keys(proof).map(gallery).join(""),
 services:services.map(([t,b])=>'<article><h3>'+t+'</h3><p>'+b+'</p></article>').join(""),
 offers:groups.map(([asset,t,b])=>'<article><img src="assets/'+asset+'.webp" width="360" height="160" loading="lazy" alt=""><h3>'+t+'</h3><p>'+b+'</p></article>').join(""),
 curriculum:curriculum.filter(([label])=>offer.creativeTrainingIncluded||label!=="Create clearer ads").map(accordion).join(""),
 launch:launch.map(([t,b])=>'<li><strong>'+t+'</strong><small>'+b+'</small></li>').join(""),faq:questions(setup,offer).map(accordion).join("")};
const page=(await read("landing.html")).replace(/\{\{(\w+)\}\}/g,(_,k)=>{if(!(k in blocks))throw Error("Missing content: "+k);return blocks[k]});
const previewOnly=process.env.VERCEL_ENV!=="production";
const closed=html("Evolve Business Launch",sub("Evolve Business Launch","<p>The partner program is in development. Enrollment and consultation requests are closed.</p>"),false);
await write("index.html",previewOnly?html(title,'<a href="#top" class="skip">Skip to content</a>'+page):closed);
for(const [name,heading] of [["book","Book your launch call"],["apply","Request a callback"],["confirmation","Your preview request"]])await write(name+".html",previewOnly?html(heading+" | Evolve Business Launch",sub(heading,booking(name))):closed);
for(const [name,heading,body] of [
 ["privacy","Preview privacy","The demonstration processes sample contact fields in your browser. Only the sample appointment status, time, timezone, and opaque references are kept in this tab’s session storage. The hosting provider may process ordinary access logs. The form does not send contact details to Evolve or a CRM."],
 ["terms","Preview terms","This site demonstrates a proposed program. Enrollment is closed. Actual services, roles, availability, and terms must be confirmed in the program agreement before enrollment."],
 ["disclosures","Program disclosures","The contracted provider performs the agreed service work. Lenders make financing decisions. A credit outcome or funding approval for a customer does not establish partner earnings. No earnings timeline or service outcome is promised. All gallery tiles and appointment times in this preview are examples."]
])await write(name+".html",previewOnly?html(heading+" | Evolve Business Launch",sub(heading,"<p>"+body+"</p>"),false):closed);
await write("style.css",await read("style.css"));
const client=(await read("app.mjs")).replace(/^import .*;$/gm,"");
const model=(await read("booking-model.mjs")).replace(/^export /gm,"");
await write("app.js",'"use strict";\n(()=>{\nconst journey='+JSON.stringify(journey)+';\n'+model+'\n'+client+'\n})();');
await write("robots.txt","User-agent: *\nDisallow: /\n");
await write("icon.svg",'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" rx="10" fill="#0d1021"/><path d="M13 10h28l-3 6H10zm-3 11h21l-3 6H7zm-3 11h28l-3 6H4z" fill="#c7ff4a"/></svg>');
console.log(previewOnly?"Built simulated partner preview in dist":"Built closed production landing page in dist");