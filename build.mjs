import {mkdir,readFile,writeFile,cp} from "node:fs/promises";
import {offer,preview,proof,companyRecord} from "./src/offer.mjs";
import { packageComparison } from "./src/packages.mjs";
import {curriculum,questions,services,launch} from "./src/content.mjs";
const dist=new URL("./dist/",import.meta.url),src=new URL("./src/",import.meta.url);
await mkdir(dist,{recursive:true});
await cp(new URL("./assets/",import.meta.url),new URL("assets/",dist),{recursive:true});
const write=(name,value)=>writeFile(new URL(name,dist),value);
const read=name=>readFile(new URL(name,src),"utf8");
const {programName} = preview;
const [brandName, ...brandDescription] = programName.split(" ");
const title = "Start a Credit Repair and Funding Business | " + programName;
const desc = "Start your own credit repair and funding business. We build your systems, coach you through finding clients and closing sales, and can do the client work under your business name.";
const wordmark = href => `<a class="brand" href="${href}" aria-label="${programName} home"><i class="mark" aria-hidden="true"><b></b><b></b><b></b></i><span>${brandName} <small>${brandDescription.join(" ")}</small></span></a>`;
const html=(title,body,script=true)=>'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow,noarchive"><meta name="theme-color" content="#0d1021"><meta name="description" content="'+desc+'"><title>'+title+'</title><link rel="stylesheet" href="style.css"><link rel="icon" href="icon.svg"></head><body>'+body+(script?'<script src="app.js" defer></script>':'')+'</body></html>';
const sub=(heading,body)=>'<main class="subpage"><div class="wrap">'+wordmark("index.html")+'<h1>'+heading+'</h1>'+body+'<p><a class="text-link" href="index.html">Back to '+programName+'</a></p></div></main>';
const accordion=([label,body])=>'<details><summary>'+label+'</summary><p>'+body+'</p></details>';
function booking(entry){return '<div class="booking" tabindex="-1" data-entry="'+entry+'" data-consultant="'+preview.consultant+'" data-duration="'+preview.duration+'"><span class="badge">Calendar preview</span><h3>Example consultations</h3><p>Enable JavaScript to try the local booking demonstration.</p></div>'}
const galleryCopy={
  credit:["Credit repair results","Before & after","A published comparison needs authorized, redacted evidence, comparable dates, the credit bureau and score model, and attribution to Evolve’s service team."],
  funding:["Funding results","Funding evidence","An authorized record documents Evolve’s role, the lender’s decision, the period, and what was approved, made available, or disbursed."],
  partner:["Student Testimonials","Student testimonial","This space is reserved for a student’s own account of the program, shared with permission, captions, and a transcript."]
};
function gallery(kind) {
  const [title, label, context] = galleryCopy[kind];
  const records = proof[kind].slice(0, 10);
  const tiles = records.map((record, index) => {
    const name = label + " " + String(index + 1).padStart(2, "0");
    return `<button class="tile" data-id="${record.id}" data-title="${name}"><span class="tile-art" aria-hidden="true"><i></i><i></i></span><strong>${name}</strong><small>Placeholder · View context</small></button>`;
  });
  return `<section class="gallery" aria-roledescription="carousel" aria-labelledby="${kind}-heading" data-kind="${kind}" data-context="${context}">
    <div class="gallery-head"><h3 id="${kind}-heading">${title}</h3>
      <div class="controls">
        <span class="counter">1 / ${records.length}</span>
        <button class="round rotation" aria-label="Pause ${title} autoplay" title="Pause autoplay"><span class="rotation-icon" aria-hidden="true"></span></button>
        <button class="round prev" aria-label="Previous slide in ${title}">‹</button>
        <button class="round next" aria-label="Next slide in ${title}">›</button>
      </div>
    </div>
    <div class="rail">${tiles.join("")}</div>
  </section>`;
}
const launchKit = [
  {
    asset: "fulfillment", question: "Who does the work?", title: "Your brand. Your delivery choice.",
    detail: "Business Launch equips you to deliver the client work. With Business Launch + Fulfillment, Evolve handles the agreed report review, eligible dispute assistance, or funding process under your brand."
  },
  {
    asset: "systems", question: "Where do leads go?", title: "One place to see who needs a call.",
    detail: "Evolve builds and tests your branded booking flow in either package. Your inquiry form, calendar, and call list show who booked and who needs a follow-up."
  },
  {
    asset: "training", question: "What do I say?", title: "Take the call with a script you’ve practiced.",
    detail: "Use coaching and sales resources to rehearse a first call. Ask what the prospect needs, explain the service, and agree on the next step."
  }
];
const blocks={programName,homeBrand:wordmark("#top"),phone:preview.displayPhone,booking:booking("landing"),galleries:Object.keys(proof).map(gallery).join(""),
 services:services.map(([service, situation, explanation]) =>
   '<article class="service-scenario"><span class="service-type">' + service +
   '</span><h3>' + situation + '</h3><p>' + explanation + '</p></article>'
 ).join(""),
 offers:launchKit.map(({asset,question,title,detail})=>
   `<article class="kit-piece kit-${asset}"><div class="kit-art"><img src="assets/${asset}.webp" width="360" height="200" loading="lazy" alt=""></div>
    <div class="kit-copy"><span class="kit-question">${question}</span><h3>${title}</h3><p>${detail}</p></div></article>`).join(""),
 curriculum:curriculum.filter(([label])=>offer.creativeTrainingIncluded||label!=="Create clearer ads").map(accordion).join(""),
 launch:launch.map(([title, detail], index) =>
   '<li><span class="launch-stop" aria-hidden="true">' + String(index + 1).padStart(2, "0") +
   '</span><div><h3>' + title + '</h3><p>' + detail + '</p></div></li>'
 ).join(""),faq:questions(offer).map(accordion).join("")};
blocks.packages = packageComparison();
const previewOnly=process.env.VERCEL_ENV!=="production";
blocks.companyRecord = previewOnly ? `<figure class="company-record" aria-label="Company track record">
  <figcaption>${companyRecord.source}</figcaption>
  <ul>${companyRecord.figures.map(({value,label}) =>
    `<li><strong>${value}</strong><span>${label}</span></li>`).join("")}</ul>
</figure>` : "";
const page=(await read("landing.html")).replace(/\{\{(\w+)\}\}/g,(_,k)=>{if(!(k in blocks))throw Error("Missing content: "+k);return blocks[k]});
const closed=html(programName,sub(programName,"<p>The coaching program is in development. Enrollment and consultation requests are closed.</p>"),false);
await write("index.html",previewOnly?html(title,'<a href="#top" class="skip">Skip to content</a>'+page):closed);
for(const [name,heading] of [["book","Plan your credit repair & funding launch"],["apply","Request a callback"],["confirmation","Your preview request"]])await write(name+".html",previewOnly?html(heading+" | "+programName,sub(heading,booking(name))):closed);
for(const [name,heading,body] of [
 ["privacy","Preview privacy","The demonstration processes sample contact fields in your browser. Only the sample appointment status, time, timezone, and opaque references are kept in this tab’s session storage. The hosting provider may process ordinary access logs. The form does not send contact details to Evolve or a CRM."],
 ["terms","Preview terms","This site demonstrates a proposed program. Enrollment is closed. Actual services, roles, availability, and terms must be confirmed in the program agreement before enrollment."],
 ["disclosures","Program disclosures","Business Launch and Business Launch + Fulfillment both include branded system setup, sales and operational coaching, and operating procedures tailored to your business. Your business delivers the client work with Business Launch. Evolve delivers the agreed credit repair and funding services under your brand with Business Launch + Fulfillment. Lenders make financing decisions. A credit outcome or funding approval for a customer does not establish partner earnings. No earnings timeline or service outcome is promised. All gallery tiles and appointment times in this preview are examples."]
])await write(name+".html",previewOnly?html(heading+" | "+programName,sub(heading,"<p>"+body+"</p>"),false):closed);
const stylesheets = ["style.css", "packages.css", "service-model.css", "launch-kit.css", "workflow.css", "handoff-map.css", "launch-path.css", "hero-motion.css", "positioning.css"];
await write("style.css", (await Promise.all(stylesheets.map(read))).join("\n"));
const client=(await read("app.mjs")).replace(/^import .*;$/gm,"");
const model=(await read("booking-model.mjs")).replace(/^export /gm,"");
const hero=(await read("hero-motion.mjs")).replace(/^export /gm,"");
await write("app.js",'"use strict";\n(()=>{\n'+model+'\n'+hero+'\n'+client+'\n})();');
await write("robots.txt","User-agent: *\nDisallow: /\n");
await write("icon.svg",'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" rx="10" fill="#0d1021"/><path d="M13 10h28l-3 6H10zm-3 11h21l-3 6H7zm-3 11h28l-3 6H4z" fill="#c7ff4a"/></svg>');
console.log(previewOnly?"Built simulated partner preview in dist":"Built closed production landing page in dist");
