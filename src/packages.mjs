import { setupCopy } from "./offer.mjs";

const tiers = [
  {
    mode: "starter",
    level: "Tier 1 · Entry level",
    benefit: "Learn to sell credit repair and funding. Start with coaching, consultation scripts, and a follow-up checklist you can practice with.",
    setup: "You arrange your own booking tools.",
    fulfillment: "No white-label fulfillment. You arrange service delivery for your clients."
  },
  {
    mode: "guided",
    level: "Tier 2 · Guided setup",
    benefit: "Launch under your own brand and learn the tools as you build. We give you the training, templates, and a checklist to test your setup.",
    setup: "You build and test your inquiry page, calendar, and follow-up using our templates.",
    fulfillment: "Included. Evolve delivers credit repair and funding services under your brand."
  },
  {
    mode: "dfy",
    level: "Tier 3 · Most support",
    benefit: "Spend your launch time practicing client calls. Give us your brand details and we’ll build your booking system, test it, and show you how to run it.",
    setup: "Evolve builds and tests your branded inquiry page, calendar, and follow-up for you.",
    fulfillment: "Included. Evolve delivers credit repair and funding services under your brand."
  }
];

function renderTier(offer, tier) {
  const [name] = setupCopy({ ...offer, setupMode: tier.mode });
  return `<article class="tier-card tier-${tier.mode}" aria-labelledby="tier-${tier.mode}-title">
    <span class="tier-level">${tier.level}</span>
    <h3 id="tier-${tier.mode}-title">${name}</h3>
    <p class="tier-benefit">${tier.benefit}</p>
    <dl class="tier-inclusions">
      <div><dt>Booking system</dt><dd>${tier.setup}</dd></div>
      <div><dt>Client service delivery</dt><dd>${tier.fulfillment}</dd></div>
    </dl>
  </article>`;
}

function checklist(name, side, items) {
  return `<div class="package-column package-${side}">
    <h4>${name}</h4>
    <ul>${items.map(item => `<li><span class="package-tick" aria-hidden="true"></span><span>${item}</span></li>`).join("")}</ul>
  </div>`;
}

export function packageComparison(offer) {
  const team = [];
  if (offer.fulfillmentAvailable) team.push("We handle fulfillment and service delivery for credit repair and funding services.");
  if (offer.trainingAvailable) team.push("We coach you through sales calls and give you scripts and customer handoff checklists.");
  if (offer.creativeTrainingIncluded) team.push("We teach you how to turn common credit and funding questions into ads.");
  const owner = [
    "You market your business under your own brand and bring in prospects.",
    "You take the sales calls, explain the service, and enroll customers.",
    "You send each enrolled customer’s intake to Evolve and keep the customer updated."
  ];
  return `<div class="tier-grid">${tiers.map(tier => renderTier(offer, tier)).join("")}</div>
    <section class="shared-package" aria-labelledby="white-label-roles">
      <h3 id="white-label-roles">Who does what on the two white-label tiers?</h3>
      <div class="shared-roles">
        ${checklist("What we handle", "team", team)}
        ${checklist("What you handle", "owner", owner)}
      </div>
    </section>`;
}
