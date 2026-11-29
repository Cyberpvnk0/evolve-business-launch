import { programTiers } from "./offer.mjs";

const sharedBenefits = [
  ["Done-for-you systems setup", "We build and test your branded inquiry page, calendar, sales pipeline, and follow-up messages."],
  ["Sales training and processes", "Practice the first call and use scripts for follow-up, enrollment, and onboarding."],
  ["Operating procedures tailored to your brand", "Get Evolve’s proven standard operating procedures adapted to your business and the way you serve clients."],
  ["Step-by-step business coaching", "Learn how to launch, run day-to-day operations, and plan for more clients."],
  ["Marketing and creative training", "Learn how to turn customer questions into ads and start conversations with prospects."]
];

const check = '<span class="tier-check" aria-hidden="true">✓</span>';
const included = check + '<span class="tier-sr">Included</span>';

function responsibilities(heading, items) {
  return `<div class="package-column"><h4>${heading}</h4><ul>${items.map(item =>
    `<li><span aria-hidden="true">✓</span>${item}</li>`
  ).join("")}</ul></div>`;
}

export function packageComparison() {
  const headers = programTiers.map((tier, index) =>
    `<th scope="col"><span class="tier-level">Tier ${index + 1}</span><span class="tier-name">${tier.name}</span><span class="tier-promise">${tier.evolveFulfills ? "Evolve delivers for your clients." : "You deliver for your clients."}</span></th>`
  );
  const rows = sharedBenefits.map(([title, detail]) =>
    `<tr><th scope="row"><strong>${title}</strong><small>${detail}</small></th>${programTiers.map(() => `<td>${included}</td>`).join("")}</tr>`
  );
  const delivery = programTiers.map(tier => tier.evolveFulfills
    ? `<td>${included}<span class="delivery-owner">Evolve delivers</span></td>`
    : '<td><span class="tier-cross" aria-hidden="true">×</span><span class="tier-sr">Not included. </span><span class="delivery-owner">You deliver</span></td>'
  );
  return `<input class="tier-details-toggle" type="checkbox" id="tier-details" aria-controls="compare-packages">
    <label class="tier-details-label" for="tier-details">Show benefit descriptions</label>
    <div class="comparison-frame"><table class="tier-comparison" id="compare-packages">
      <caption class="tier-sr">Compare Business Launch and Business Launch + Fulfillment</caption>
      <colgroup><col class="feature-col"><col><col></colgroup>
      <thead><tr><th scope="col">What you get</th>${headers.join("")}</tr></thead>
      <tbody>${rows.join("")}
        <tr class="fulfillment-row"><th scope="row"><strong>White-label fulfillment by Evolve</strong><small>Credit repair and funding services delivered under your brand.</small></th>${delivery.join("")}</tr>
      </tbody>
    </table></div>
    <section class="shared-package" aria-labelledby="package-roles">
      <h3 id="package-roles">After a client signs, who does what?</h3>
      <div class="shared-roles">
        ${responsibilities("What we handle", [
          "On both tiers, we set up your systems and teach you how to operate them.",
          "On Business Launch + Fulfillment, we take over the agreed credit repair or funding work after the sale. That gives you time to speak with your next prospect."
        ])}
        ${responsibilities("What you handle", [
          "On both tiers, you find prospects, lead consultations, and record the sale.",
          "On Business Launch, you deliver the service and update the client. On Business Launch + Fulfillment, your system routes the case to Evolve."
        ])}
      </div>
    </section>`;
}
