export const services = [
  ["Credit repair", "An unfamiliar account on a credit report.", "Ask the customer which entry looks wrong. The service work includes reviewing the report and assisting with eligible disputes."],
  ["Personal funding", "A car repair they can’t cover upfront.", "Talk through the expense and help a suitable applicant explore personal financing. The lender decides eligibility and terms."],
  ["Business funding", "A bigger order, but inventory is due first.", "Map out what the owner needs to buy and when. The funding process helps the owner explore financing. The lender decides eligibility and terms."]
];
export const curriculum = [
  ["Know which service fits","Practice two different conversations. A renter with an unfamiliar collection may want a report review. A shop owner buying inventory may want to explore business financing. Learn how Evolve handles credit repair and funding cases, and which decisions belong to the lender."],
  ["Find people to talk to","Choose an audience you understand and a problem your service addresses. Practice a short introduction a referral contact could share, with a link to your inquiry page."],
  ["Get from inquiry to booked call","Submit a sample inquiry, find it on your lead list, and book a test call. Check that the service interest and appointment appear together so you know whom you’re calling and why."],
  ["Practice the consultation","Ask about the goal and timing. Restate what you heard, explain the appropriate service in plain language, and ask whether the prospect wants to proceed, think it over, or stop there."],
  ["Create clearer ads","Try writing an ad around a question such as “What can I do about an unfamiliar collection?” Explain what a review can cover and invite the reader to book a conversation."],
  ["Follow up without losing the thread","After a call, record the outcome, what you agreed to do, and when. Open the due list at the start of your workday and contact only the people who gave permission."],
  ["Hand off an enrolled customer","Use your tailored intake procedure to open the case and record the next action. On Business Launch, your business handles the work. On Business Launch + Fulfillment, send the authorized intake to Evolve and keep your customer updated."],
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
    story: "The owner asks about the entry, explains the review process, and asks whether I want my concern passed to Evolve for review. I get to choose.",
    system: "The call record is ready for the owner to enter the decision.",
    owner: "Ask permission before sharing the concern. Explain that the landlord makes the rental decision.",
    choices: ["Give permission for review", "End after the consultation"]
  },
  {
    stage: "Next action", title: "I know who’s taking the next step.",
    story: "I chose a review. The owner explains the paperwork I’d need to complete before Evolve’s credit repair team can begin.",
    system: "The owner records permission and prepares the agreed handoff, subject to enrollment.",
    owner: "Complete the intake with the renter. Evolve’s credit repair team then reviews the reported concern.",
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
  ["Choose your starting service", "Talk with Alec about whom you want to help. Confirm your location and whether your business will deliver client services or use Evolve’s white-label fulfillment."],
  ["Rehearse a customer inquiry", "Evolve sets up and tests your branded booking flow. Walk through a sample inquiry, practice the call, and use your tailored operating procedure to record the next step."],
  ["Invite your first prospects", "Start with one channel you can work consistently. Ask a referral contact to share the page with interested people, or use an ad to invite inquiries."],
  ["Take the call and record the next step", "Use the call outline to understand the need and record the next action. If your package includes Evolve fulfillment, send the authorized intake after enrollment."],
  ["Build a routine you can grow", "Check today’s calls, follow-ups, and open cases. As inquiries increase, review overdue tasks and your capacity to serve more clients before expanding your outreach."]
];
export function questions(config) { return [
  ["I’ve never worked in credit or funding. Where do I start?","Start with one conversation you can explain clearly. Practice describing the service and asking the first few questions on a sales call. Both packages give you sales training and operational coaching, along with a branded system Evolve builds and tests for you. We’ll review the requirements for your role and location before enrollment."],
  ["Will this be my own brand?","Yes. You run the customer-facing business under your brand. On Business Launch, you also perform the client work. On Business Launch + Fulfillment, Evolve delivers the agreed services for you under that same brand. We’ll walk through branding and customer disclosures before enrollment."],
  ["Do I have to do the credit repair or arrange the financing myself?","With Business Launch, your business performs the credit repair and funding service work. With Business Launch + Fulfillment, Evolve performs it under your brand. In either package, you take the consultation, agree on the next step, and stay in touch with the client. Lenders make financing decisions."],
  ["Which launch package is right for me?","Both include done-for-you branded setup, sales training, operational coaching, and Evolve’s proven operating procedures adapted to your business. Choose Business Launch to deliver credit repair and funding services yourself. Choose Business Launch + Fulfillment for Evolve’s team to deliver those services under your brand."],
  ["How do I find prospects if I don’t have an audience?","Start with a group you already understand. Explain the service to potential referral contacts or use the creative training to build an ad around one customer problem. Send interested people to your page and keep track of which conversations lead to booked calls. You’re responsible for outreach."],
  ["What happens if more customers start coming in?","Keep a list of upcoming calls, overdue follow-ups, and open cases. If Evolve handles your fulfillment, check in with our service team before expanding outreach. With Business Launch, check how many active cases your own operation can handle."],
  ["Can you make or manage my ads?", config.managedAdsAvailable ? "Managed advertising is an optional service with its own scope." : "Both packages include training and resources to help you develop your own ads. Custom ad production and campaign management are outside the current preview scope."],
  ["Will AI run the whole business?","AI can assist with defined intake, booking, and routine administration. You handle sales judgment, customer relationships, and business oversight."],
  ["How soon will I make money?","There’s no promised earnings timeline. Outcomes depend on execution, demand, acquisition, sales, and other factors."],
  ["Can I operate from another country?","Tell us where you plan to work. We’ll confirm which services Evolve supports in your location and review the applicable requirements before enrollment."],
  ["Does everyone with a low score need credit repair?","No. Some people need another next step. The training covers suitability and service limits."],
  ["What happens on the launch call?","Talk with Alec about what you want to build, who handles each part, and whether the available support fits your goals."]
]; }
