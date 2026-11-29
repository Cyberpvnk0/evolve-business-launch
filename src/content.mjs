export const services = [
  ["Credit repair","Connect customers with report review and assistance with eligible disputes. Accurate negative information cannot simply be removed on request."],
  ["Personal funding","Help suitable applicants explore personal financing based on their circumstances. The lender determines eligibility and terms."],
  ["Business funding","Help owners explain their capital needs and explore financing for their business. The contracted team handles the agreed process."]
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
  ["Inquiry received","Website","Demo Prospect submits the inquiry form."],
  ["Service interest recorded","Intake","The example record is tagged for business funding."],
  ["Consultation selected","Calendar","Demo Prospect chooses an example appointment."],
  ["Reminder queued","Follow-up","A confirmation and permitted reminder enter the sample queue."],
  ["Call assigned","CRM","The assigned owner sees the consultation in the call queue."],
  ["Conversation completed","Consultation","You discuss fit and record the agreed next action."],
  ["Handoff prepared","Fulfillment","After enrollment, the contracted team receives the agreed intake."]
];
export const launch = [
  ["Talk through the model","Explore the services and decide whether the work fits your goals."],
  ["Map your launch","Confirm your operating location, responsibilities, and agreed support."],
  ["Put the setup in place","Bring your brand assets and complete the training and implementation."],
  ["Test the journey","Walk through capture, booking, follow-up, and handoff."],
  ["Run the business","Work the call queue, manage relationships, and review outcomes."]
];
export function questions(setup,config) { return [
  ["Do I need credit repair or funding experience?","You can begin learning without industry experience. You’ll need to complete training and meet the requirements for your role and location."],
  ["Will this be my own brand?","Yes, within the provider agreement. We’ll cover branding boundaries, service relationships, and required disclosures before enrollment."],
  ["Who performs the credit repair and funding work?","The contracted provider performs the agreed service work. You manage customer relationships and communications. Lenders make financing decisions."],
  ["Will you set up my website and automations?",setup],
  ["Can I learn to configure the systems myself?","Systems training explains how the tools connect and how to operate them. The guided setup option uses the supplied training and resources."],
  ["Do I need to post on social media every day?","Your acquisition plan can use referrals, advertising, and permitted follow-up. Choose methods you can consistently execute."],
  ["Can you make or manage my ads?", config.managedAdsAvailable ? "Managed advertising is an optional service with its own scope." : "The proposed program includes creative training and starter resources. Custom ad production and campaign management are outside the current preview scope."],
  ["Will AI run the whole business?","AI can assist with defined intake, booking, and routine administration. You handle sales judgment, customer relationships, and business oversight."],
  ["How soon will I make money?","There’s no promised earnings timeline. Outcomes depend on execution, demand, acquisition, sales, and other factors."],
  ["Can I operate from another country?","Tell us where you plan to work. We’ll confirm provider access, supported locations, and applicable requirements before enrollment."],
  ["Does everyone with a low score need credit repair?","No. Some people need another next step. The training covers suitability and service limits."],
  ["What happens on the launch call?","Talk with Alec about what you want to build, who handles each part, and whether the available support fits your goals."]
]; }