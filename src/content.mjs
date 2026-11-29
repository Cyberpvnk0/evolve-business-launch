export const services = [
  ["Credit repair", "An unfamiliar account on a credit report.", "Help the customer identify what looks wrong. The contracted credit repair team reviews the report and assists with eligible disputes."],
  ["Personal funding", "A car repair they can’t cover upfront.", "Talk through the expense and help a suitable applicant explore personal financing. The lender decides eligibility and terms."],
  ["Business funding", "A bigger order, but inventory is due first.", "Map out what the owner needs to buy and when. The contracted funding team handles the agreed financing process, and the lender makes the decision."]
];
export const curriculum = [
  ["Know which service fits","Practice two different conversations. A renter with an unfamiliar collection may want a report review. A shop owner buying inventory may want to explore business financing. Learn what each provider can do and who makes the final decisions."],
  ["Find people to talk to","Choose an audience you understand and a problem your service addresses. Practice a short introduction a referral contact could share, with a link to your inquiry page."],
  ["Get from inquiry to booked call","Submit a sample inquiry, find it on your lead list, and book a test call. Check that the service interest and appointment appear together so you know whom you’re calling and why."],
  ["Practice the consultation","Ask about the goal and timing. Restate what you heard, explain the appropriate service in plain language, and ask whether the prospect wants to proceed, think it over, or stop there."],
  ["Create clearer ads","Try writing an ad around a question such as “What can I do about an unfamiliar collection?” Explain what a review can cover and invite the reader to book a conversation."],
  ["Follow up without losing the thread","After a call, record the outcome, what you agreed to do, and when. Open the due list at the start of your workday and contact only the people who gave permission."],
  ["Hand off an enrolled customer","Use the intake checklist to gather the agreed details. Route the case to the contracted team, record who owns the next action, and tell the customer how you’ll keep them updated."],
  ["Grow without losing track of clients","Review the calls still to make and the cases waiting on a handoff or update. If inquiries are piling up, work out where they stall before bringing in more prospects."]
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
  ["Choose your starting service", "Talk with Alec about whom you want to help. Confirm the services supported in your location, your role, and how much setup you want to handle."],
  ["Rehearse a customer inquiry", "Put your brand and booking flow in place. Submit a test lead, find it in the call queue, practice the conversation, and check the handoff."],
  ["Invite your first prospects", "Start with one channel you can work consistently. Ask a referral contact to share the page with interested people, or use an ad to invite inquiries."],
  ["Take the call and record the next step", "Use the call outline to understand the need. Log a permitted follow-up or, after enrollment, send the authorized intake to the fulfillment team."],
  ["Build a routine you can grow", "Check today’s calls, follow-ups, and open cases. As inquiries increase, review overdue tasks and provider capacity before expanding your outreach."]
];
export function questions(setup,config) { return [
  ["I’ve never worked in credit or funding. Where do I start?","Start with one conversation you can explain clearly. Practice with the service guide and call script, then run a sample customer through booking and handoff. We’ll review the requirements for your role and location before enrollment."],
  ["Will this be my own brand?","Yes, within the provider agreement. We’ll cover branding boundaries, service relationships, and required disclosures before enrollment."],
  ["Do I have to do the credit repair or arrange the financing myself?","The contracted provider handles the agreed report review, eligible dispute assistance, or funding process. You explain the service accurately, seek the customer’s permission, complete the agreed handoff after enrollment, and stay in touch. Lenders make financing decisions."],
  ["Will you set up my website and automations?","With done-for-you launch setup, we configure your agreed funnel, calendar, CRM pipeline, and follow-up. With guided launch setup, you configure those tools using our training and templates."],
  ["Can I learn to configure the systems myself?","Systems training explains how the tools connect and how to operate them. The guided setup option uses the supplied training and resources."],
  ["How do I find prospects if I don’t have an audience?","Start with a group you already understand. Explain the service to potential referral contacts or use the creative training to build an ad around one customer problem. Send interested people to your page and keep track of which conversations lead to booked calls. You’re responsible for outreach."],
  ["What happens if more customers start coming in?","Your lead list shows upcoming calls and overdue follow-ups. The contracted team performs the agreed service work after each handoff. You monitor open cases and customer updates and confirm delivery capacity before you expand."],
  ["Can you make or manage my ads?", config.managedAdsAvailable ? "Managed advertising is an optional service with its own scope." : "The proposed program includes creative training and starter resources. Custom ad production and campaign management are outside the current preview scope."],
  ["Will AI run the whole business?","AI can assist with defined intake, booking, and routine administration. You handle sales judgment, customer relationships, and business oversight."],
  ["How soon will I make money?","There’s no promised earnings timeline. Outcomes depend on execution, demand, acquisition, sales, and other factors."],
  ["Can I operate from another country?","Tell us where you plan to work. We’ll confirm provider access, supported locations, and applicable requirements before enrollment."],
  ["Does everyone with a low score need credit repair?","No. Some people need another next step. The training covers suitability and service limits."],
  ["What happens on the launch call?","Talk with Alec about what you want to build, who handles each part, and whether the available support fits your goals."]
]; }
