export const services = [
  ["Credit repair", "An unfamiliar account on a credit report.", "Help the customer identify what looks wrong. The contracted credit repair team reviews the report and assists with eligible disputes."],
  ["Personal funding", "A car repair they can’t cover upfront.", "Talk through the expense and help a suitable applicant explore personal financing. The lender decides eligibility and terms."],
  ["Business funding", "A bigger order, but inventory is due first.", "Map out what the owner needs to buy and when. The contracted funding team handles the agreed financing process, and the lender makes the decision."]
];
export const curriculum = [
  ["Understand the services","Learn customer suitability, the credit repair and funding processes, and the limits of each service."],
  ["Build your customer journey","Map the path from the first inquiry to the agreed fulfillment handoff."],
  ["Operate your systems","Use your funnel, forms, calendar, CRM, and follow-up tools."],
  ["Lead a sales call","Ask useful questions, explain the service, handle objections, and agree on the next step."],
  ["Create clearer ads","Turn customer questions and authorized proof into hooks, scripts, and creative variations."],
  ["Work your leads","Review the daily call queue, follow up with permission, and record outcomes."],
  ["Manage delivery","Handle onboarding, customer updates, and escalation with the contracted service team."],
  ["Improve the business","Review actual performance and fix weak points in the customer journey."]
];
export const journey = [
  {
    stage: "Inquiry", title: "I found an apartment I love.",
    story: "My credit’s rough, and the landlord is going to check it. One collection on my report looks wrong. How do I figure out what’s going on before I apply?",
    system: "The credit repair page gives the renter a place to ask for help.",
    owner: "Explain what a report review can cover so the renter can decide whether to reach out.",
    choices: ["Ask about the collection"]
  },
  {
    stage: "Intake", title: "Here’s what looks wrong.",
    story: "The form asks what I noticed. I can describe the problem before deciding whether to book a call.",
    system: "The intake form saves the selected concern with the example inquiry.",
    owner: "Use that detail to prepare a useful first question for the call.",
    choices: ["I don’t recognize the account", "The balance looks wrong"]
  },
  {
    stage: "Calendar", title: "Let me find a time to talk.",
    story: "I’ve flagged {issue}. I can pick a time to talk through it before I send in my apartment application.",
    system: "The sample calendar attaches the selected time to the inquiry.",
    owner: "See the renter’s concern and appointment together in the call queue.",
    choices: ["Tuesday at 12:30 PM", "Thursday at 3:00 PM"]
  },
  {
    stage: "Confirmation", title: "I know when we’re talking.",
    story: "My example call is set for {time} Eastern. I’ll have the report handy so I can point to the entry I’m asking about.",
    system: "The sample appointment queues a confirmation and a permitted reminder.",
    owner: "Review the inquiry before the call. The renter wants help with {issue}.",
    choices: ["Join my example call"]
  },
  {
    stage: "Consultation", title: "I’ve explained my concern. Now what?",
    story: "The owner asks about the entry, explains the review process, and asks whether I want my concern passed to the service team. I get to choose.",
    system: "The call record is ready for the owner to enter the decision.",
    owner: "Ask permission before sharing the concern. Explain that the landlord makes the rental decision.",
    choices: ["Give permission for review", "End after the consultation"]
  },
  {
    stage: "Next action", title: "I know who’s taking the next step.",
    story: "I chose a review. The owner explains the paperwork I’d need to complete before the provider can begin.",
    system: "The owner records permission and prepares the agreed handoff, subject to enrollment.",
    owner: "Complete the intake with the renter. The contracted provider then reviews the reported concern.",
    choices: ["Replay my scenario"],
    declined: {
      title: "I’ve decided to stop here.",
      story: "I leave the call with a clearer understanding of the entry and what a review would involve. I can come back if I want help later.",
      system: "The sample record closes at consultation. No service handoff is created.",
      owner: "Record the renter’s choice and leave the next contact up to them."
    }
  }
];
export const launch = [
  ["Talk it through", "Meet with Alec to review the services, who delivers them and what you’d handle."],
  ["Map your launch", "Confirm which services your location supports and agree on responsibilities."],
  ["Set up shop", "Bring your brand assets, complete the training and put the agreed systems in place."],
  ["Run a test", "Trace a sample inquiry through booking, follow-up and the handoff to the service team."],
  ["Work your leads", "Open your call queue, speak with prospects and record the next action after each call."]
];
export function questions(setup,config) { return [
  ["Do I need credit repair or funding experience?","You can begin learning without industry experience. You’ll need to complete training and meet the requirements for your role and location."],
  ["Will this be my own brand?","Yes, within the provider agreement. We’ll cover branding boundaries, service relationships, and required disclosures before enrollment."],
  ["Who performs the credit repair and funding work?","The contracted provider performs the agreed service work. You manage customer relationships and communications. Lenders make financing decisions."],
  ["Will you set up my website and automations?","With done-for-you launch setup, we configure your agreed funnel, calendar, CRM pipeline, and follow-up. With guided launch setup, you configure those tools using our training and templates."],
  ["Can I learn to configure the systems myself?","Systems training explains how the tools connect and how to operate them. The guided setup option uses the supplied training and resources."],
  ["Do I need to post on social media every day?","Your acquisition plan can use referrals, advertising, and permitted follow-up. Choose methods you can consistently execute."],
  ["Can you make or manage my ads?", config.managedAdsAvailable ? "Managed advertising is an optional service with its own scope." : "The proposed program includes creative training and starter resources. Custom ad production and campaign management are outside the current preview scope."],
  ["Will AI run the whole business?","AI can assist with defined intake, booking, and routine administration. You handle sales judgment, customer relationships, and business oversight."],
  ["How soon will I make money?","There’s no promised earnings timeline. Outcomes depend on execution, demand, acquisition, sales, and other factors."],
  ["Can I operate from another country?","Tell us where you plan to work. We’ll confirm provider access, supported locations, and applicable requirements before enrollment."],
  ["Does everyone with a low score need credit repair?","No. Some people need another next step. The training covers suitability and service limits."],
  ["What happens on the launch call?","Talk with Alec about what you want to build, who handles each part, and whether the available support fits your goals."]
]; }
