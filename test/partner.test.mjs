import test from "node:test";
import assert from "node:assert/strict";
import {transition,emptyState,exampleSlots} from "../src/booking-model.mjs";
import {preview,offer,proof,setupCopy,phoneRoute} from "../src/offer.mjs";
import {packageComparison} from "../src/packages.mjs";
const now=Date.parse("2026-06-12T12:00Z"), slots=exampleSlots(now), start=emptyState();
const make=(type,key,slot)=>({type,key,slot,zone:"America/New_York"});
const book=make("book","first",slots[0]);
test("duplicate submission and retry after a lost response return the same record",()=>{
  const state=transition(start,book,slots,now);
  assert.equal(state.record.status,"booked");assert.equal(transition(state,book,slots,now),state);
  assert.throws(()=>transition(state,{...book,key:"second"},slots,now),/current sample/);
});
test("stale slot and calendar error preserve the previous state",()=>{
  assert.throws(()=>transition(start,book,[],now),/no longer available/);
  assert.throws(()=>transition(start,{...book,failure:"provider"},slots,now),/unavailable/);
  assert.deepEqual(start,emptyState());
});
test("reschedule and cancel retain appointment reference; callback has no appointment",()=>{
  const original=transition(start,book,slots,now);
  const moved=transition(original,make("reschedule","change",slots[1]),slots,now);
  assert.equal(moved.record.ref,original.record.ref);assert.equal(moved.record.slot,slots[1]);
  const canceled=transition(moved,make("cancel","end"),slots,now);assert.equal(canceled.record.status,"canceled");assert.equal(canceled.record.slot,null);
  const call=transition(start,make("callback","request"),slots,now);assert.equal(call.record.status,"callback");assert.equal(call.record.slot,null);
});
test("Eastern phone boundaries, DST, exceptions, and unanswered routing",()=>{
  const cfg={...preview,businessDays:["Mon"],aiEnabled:true};
  for(const [time,out] of [["2026-07-06T15:59Z","booking-assistant"],["2026-07-06T16:00Z","ring-consultant"],["2026-07-06T21:00Z","booking-assistant"],["2026-12-07T17:00Z","ring-consultant"],["2026-12-07T22:00Z","booking-assistant"]])assert.equal(phoneRoute(new Date(time),cfg),out);
  const open=new Date("2026-07-06T17:00Z");assert.equal(phoneRoute(open,preview),"schedule-unconfirmed");assert.equal(phoneRoute(open,cfg,"partner",false),"booking-assistant");assert.equal(phoneRoute(open,{...cfg,exceptions:["2026-07-06"]}),"booking-assistant");assert.equal(phoneRoute(open,cfg,"consumer"),"consumer-handoff");
});
test("unreleased evidence, proposed setup, and enrollment state",()=>{
  assert.deepEqual(Object.values(proof).map(x=>x.length),[50,20,10]);assert.equal(Object.values(proof).flat().filter(x=>x.approved).length,0);
  assert.equal(offer.enrollmentEnabled,false);assert.match(setupCopy({...offer,setupMode:"guided"})[0],/Guided/);
});
test("the entry tier excludes white-label fulfillment and each launch tier identifies its setup owner", () => {
  const cards = [...packageComparison(offer).matchAll(/<article\b[^>]*>([\s\S]*?)<\/article>/g)].map(match => match[1]);
  assert.equal(cards.length, 3);
  const [starter, guided, doneForYou] = cards;
  assert.match(starter, />Starter Coaching<\/h3>/);
  assert.match(starter, /No white-label fulfillment/);
  assert.match(guided, />Guided Launch<\/h3>/);
  assert.match(guided, /You build and test/);
  assert.match(doneForYou, />Done-for-You Launch<\/h3>/);
  assert.match(doneForYou, /Evolve builds and tests/);
  for (const card of [guided, doneForYou]) {
    assert.match(card, /Evolve delivers credit repair and funding services under your brand/);
  }
});
