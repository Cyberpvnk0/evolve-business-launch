/** @typedef {{setupMode:"dfy"|"guided", trainingAvailable:boolean, fulfillmentAvailable:boolean,
 * creativeTrainingIncluded:boolean, managedAdsAvailable:boolean, dfyCreativeIncluded:boolean,
 * providerPartnerRightsConfirmed:boolean, supportedOperatingLocations:string[], enrollmentEnabled:boolean}} PartnerOffer */
/** @type {PartnerOffer} */
export const offer = {
  setupMode: "dfy", trainingAvailable: true, fulfillmentAvailable: true,
  creativeTrainingIncluded: true, managedAdsAvailable: false, dfyCreativeIncluded: false,
  providerPartnerRightsConfirmed: false, supportedOperatingLocations: [], enrollmentEnabled: false
};
export const preview = {
  programName: "Evolve Business Launch", consultant: "Alec", duration: 30,
  displayPhone: "904-123-4567", zone: "America/New_York", businessDays: [], exceptions: [],
  announcement: "Potential Evolve Client", aiEnabled: false, liveStart: 12, liveEnd: 17
};
export function setupCopy(config) {
  return config.setupMode === "dfy"
    ? ["Done-for-you launch setup", "We configure your agreed funnel, calendar, pipeline, and follow-up workflows. Then we test the handoff with you and teach you how to run it."]
    : ["Guided launch setup", "Build your funnel, calendar, pipeline, and follow-up workflows with the supplied training, templates, and checklists."];
}
export function phoneRoute(when, config, intent = "partner", answered = true) {
  if (intent !== "partner") return intent === "support" ? "support-handoff" : "consumer-handoff";
  if (!config.businessDays.length) return "schedule-unconfirmed";
  const parts = Object.fromEntries(new Intl.DateTimeFormat("en-US", {
    timeZone: config.zone, weekday:"short", year:"numeric", month:"2-digit", day:"2-digit",
    hour:"2-digit", hourCycle:"h23"
  }).formatToParts(when).map(p => [p.type,p.value]));
  const day = [parts.year,parts.month,parts.day].join("-");
  if (answered && config.businessDays.includes(parts.weekday) && !config.exceptions.includes(day)
    && +parts.hour >= config.liveStart && +parts.hour < config.liveEnd) return "ring-consultant";
  return config.aiEnabled ? "booking-assistant" : "callback-option";
}
export function proofSlots(kind, count) {
  return Array.from({length:count}, (_,i)=>({
    id:kind+"-"+String(i+1).padStart(2,"0"),kind,approved:false,asset:null,attribution:null,
    period:null,release:null,context:null,evidenceType:null,model:null,bureau:null,captionTrack:null,transcript:null
  }));
}
export const proof = { credit:proofSlots("credit",50), funding:proofSlots("funding",20), partner:proofSlots("partner",10) };