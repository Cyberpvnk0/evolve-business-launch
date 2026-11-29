/** @typedef {{setupMode:"starter"|"dfy"|"guided", trainingAvailable:boolean, fulfillmentAvailable:boolean,
 * creativeTrainingIncluded:boolean, managedAdsAvailable:boolean, dfyCreativeIncluded:boolean,
 * partnerAgreementApproved:boolean, supportedOperatingLocations:string[], enrollmentEnabled:boolean}} PartnerOffer */
/** @type {PartnerOffer} */
export const offer = {
  setupMode: "dfy", trainingAvailable: true, fulfillmentAvailable: true,
  creativeTrainingIncluded: true, managedAdsAvailable: false, dfyCreativeIncluded: false,
  partnerAgreementApproved: false, supportedOperatingLocations: [], enrollmentEnabled: false
};
export const preview = {
  programName: "Evolve Business Launch", consultant: "Alec", duration: 30,
  displayPhone: "904-123-4567", zone: "America/New_York", businessDays: [], exceptions: [],
  announcement: "Potential Evolve Client", aiEnabled: false, liveStart: 12, liveEnd: 17
};

// Owner-reported service-company history for the review build. No student outcomes are implied.
export const companyRecord = {
  source: "Evolve’s credit repair & funding operation · Company-reported",
  figures: [
    { value: "5 years", label: "Running the business" },
    { value: "3,000+", label: "Clients helped" },
    { value: "$10M+", label: "Funding secured for clients" }
  ]
};
export function setupCopy(config) {
  switch (config.setupMode) {
    case "starter":
      return ["Starter Coaching", "Begin with business coaching and selected sales resources. You arrange your own systems and service delivery."];
    case "guided":
      return ["Guided Launch", "Build your booking system using Evolve’s templates and training. Evolve handles the agreed credit repair and funding work for your clients."];
    case "dfy":
      return ["Done-for-You Launch", "Evolve builds and tests your booking system and handles the agreed credit repair and funding work for your clients."];
    default:
      throw new Error("Unknown launch package: " + config.setupMode);
  }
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
