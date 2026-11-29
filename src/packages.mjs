import { setupCopy } from "./offer.mjs";

const packages = {
  dfy: {
    summary: "We build the launch systems for you.",
    team: ["Build your branded funnel", "Connect the forms, calendar, CRM pipeline, and follow-up workflows."],
    owner: ["Shape your brand", "Supply your brand assets and review the setup before you use it."]
  },
  guided: {
    summary: "You build with our templates and training.",
    team: ["Guide your setup", "Supply funnel templates, configuration training, and a checklist for testing the handoff."],
    owner: ["Build and test your systems", "Brand your funnel, connect the calendar and CRM, and test the inquiry-to-handoff path."]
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
    if (offer.trainingAvailable) team.push(["Teach the sales process", "Get scripts and operating checklists for consultations, follow-up, and onboarding."]);
    if (offer.creativeTrainingIncluded) team.push(["Supply creative training", "Learn to turn real customer questions into ad hooks and scripts."]);
    if (offer.fulfillmentAvailable) team.push(["Fulfillment by our provider", "Our contracted provider handles the agreed credit repair and funding work."]);
    const owner = [
      scope.owner,
      ["Bring in prospects", "Promote your business, work your lead list, and follow up with permission."],
      ["Take the sales calls", "Listen to the customer, explain the service, and agree on the next step."],
      ["Manage the relationship", "Make the handoff, keep the customer informed, and handle their questions."]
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
