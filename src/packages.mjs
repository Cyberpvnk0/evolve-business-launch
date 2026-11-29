import { setupCopy } from "./offer.mjs";

const packages = {
  dfy: {
    summary: "We connect your funnel, calendar, and follow-up.",
    team: ["Build your booking flow", "We connect your branded inquiry form to the calendar and lead list, then test the trip from inquiry to booked call."],
    owner: ["Approve your setup", "Bring your logo and service details. Walk through a sample booking so you know where to find your first inquiry."]
  },
  guided: {
    summary: "You connect the tools with our templates and training.",
    team: ["Guide your setup", "Use our funnel templates, configuration training, and test checklist to connect the steps yourself."],
    owner: ["Build your booking flow", "Add your brand, connect your form to the calendar and lead list, then submit a test inquiry and book a sample call."]
  }
};

function checklist(heading, side, rows) {
  return `<div class="package-column package-${side}">
    <h3>${heading}</h3>
    <ul>${rows.map(([action, detail]) => `<li><span class="package-tick" aria-hidden="true"></span><div><strong>${action}</strong><p>${detail}</p></div></li>`).join("")}</ul>
  </div>`;
}

export function packageComparison(offer) {
  const selectors = [];
  const panels = [];
  for (const [mode, scope] of Object.entries(packages)) {
    const [name] = setupCopy({ ...offer, setupMode: mode });
    selectors.push(`<input class="package-choice" type="radio" id="choose-${mode}" name="launch-package" aria-controls="scope-${mode}" ${offer.setupMode === mode ? "checked" : ""}>
      <label for="choose-${mode}" class="package-label"><span class="choice-mark" aria-hidden="true"></span><span><strong>${name}</strong><small>${scope.summary}</small></span></label>`);
    const team = [scope.team];
    if (offer.trainingAvailable) team.push(["Teach the first call", "Use a script to ask what the prospect needs, explain the service limits, and agree on a next step."]);
    if (offer.creativeTrainingIncluded) team.push(["Teach you to reach prospects", "Turn a question your audience asks into an ad that describes the service and invites a consultation."]);
    if (offer.fulfillmentAvailable) team.push(["Provide a fulfillment team", "After enrollment, the contracted team handles the agreed credit repair or funding work behind your brand."]);
    const owner = [
      scope.owner,
      ["Start the conversations", "Choose who you want to serve. Share your booking page through referrals or the ads you run."],
      ["Lead the consultation", "Ask about the report concern or funding need. Explain who does the work and what the customer can expect."],
      ["Own the follow-up", "Log the next action after each call. Send the agreed intake after enrollment and keep the customer up to date."]
    ];
    panels.push(`<section class="package-panel" id="scope-${mode}" aria-label="${name} responsibilities">
      ${checklist("What we handle", "team", team)}
      ${checklist("What you handle", "owner", owner)}
    </section>`);
  }
  return `<fieldset class="package-switcher"><legend>Compare launch packages</legend>
    ${selectors.join("")}
    <input id="package-details" class="package-detail-input" type="checkbox" aria-controls="scope-dfy scope-guided">
    <label for="package-details" class="package-detail-label"><span aria-hidden="true"></span>Show task details</label>
    ${panels.join("")}</fieldset>`;
}
