// The steps shown on /route/. `who` and `visa` decide which readers see a step.
export type Who = "phd" | "postdoc" | "visiting";

export interface Step {
  title: string;
  text: string;
  actor: string;
  time?: string;
  who: Who[];
  visa?: "yes" | "no";
  sources: string[];
  link?: [path: string, label: string];
}

const staff: Who[] = ["phd", "postdoc"];
const all: Who[] = ["phd", "postdoc", "visiting"];

export const PHASES: { title: string; steps: Step[] }[] = [
  {
    title: "Before you accept",
    steps: [
      {
        title: "Find out which permit the institution will use",
        text: "Ask whether you will get an employment contract, a hosting agreement or both. That decides your permit, and the permit affects your family, your renewals and what happens when the contract ends.",
        actor: "You and the institution",
        who: staff,
        sources: ["stay-and-work-researchers", "hosting-agreement-as-contract"],
        link: ["/before-you-accept/", "Questions to ask"],
      },
      {
        title: "Agree the purpose and length of the visit",
        text: "A stay of up to 90 days and a longer one follow different rules, and permission to stay is not permission to work. Settle the dates and the activity with your host first.",
        actor: "You and your host",
        who: ["visiting"],
        sources: ["short-visit-work", "schengen-90-180"],
        link: ["/visiting/", "Short and long visits"],
      },
    ],
  },
  {
    title: "Before you travel",
    steps: [
      {
        title: "Collect your documents",
        text: "Get your diploma, transcript, criminal record statement and any family certificates. Ask the institution which need an apostille or a certified translation, because requirements differ by office and by country.",
        actor: "You",
        who: all,
        sources: ["residence-research-conditions", "permit-filing"],
        link: ["/before-arrival/", "Document list"],
      },
      {
        title: "Have your degree assessed",
        text: "The national agency, AZVO, assesses foreign degrees for employment. Ask the employer whether it needs this before it can sign the contract.",
        actor: "You",
        time: "Not published by AZVO",
        who: staff,
        sources: ["degree-assessment"],
        link: ["/before-arrival/", "Degree recognition"],
      },
      {
        title: "Have your degree recognised for doctoral study",
        text: "The university where you will enrol runs its own academic recognition. It is separate from AZVO's assessment, so you may need both.",
        actor: "You and the university",
        time: "Within two months at the University of Zagreb",
        who: ["phd"],
        sources: ["academic-recognition"],
        link: ["/before-arrival/", "Degree recognition"],
      },
      {
        title: "Apply for the permit",
        text: "On the work route, you or the employer can file the application, so ask who will. On the research route, the institution first needs approval or accreditation to host you, and then you apply with the hosting agreement.",
        actor: "You or the institution",
        time: "Work route: 90 days, or 120 in complex cases",
        who: staff,
        sources: ["permit-filing", "permit-decision-time", "hosting-agreement-as-contract"],
        link: ["/permits/", "Compare the permits"],
      },
      {
        title: "Get the right permission for your visit",
        text: "Scientists visiting for up to 90 days may need a work registration certificate, filed with the police before the work starts. For longer research stays, ask your host for a hosting agreement.",
        actor: "You or your host",
        who: ["visiting"],
        sources: ["short-visit-work", "residence-research-conditions"],
        link: ["/visiting/", "Short and long visits"],
      },
      {
        title: "Apply for a long-stay visa",
        text: "If your permit has been granted, the visa lets you enter and collect your card. If you have a hosting agreement but no permit yet, it can let you enter and apply at a police station.",
        actor: "You, at an embassy or visa centre",
        time: "Apply up to two months before the permit starts",
        who: staff,
        visa: "yes",
        sources: ["visa-d"],
        link: ["/before-arrival/", "Visas"],
      },
      {
        title: "Apply for an entry visa",
        text: "For a visit of up to 90 days you normally need a short-stay Schengen visa. For a longer stay, the long-stay visa applies instead.",
        actor: "You, at an embassy or visa centre",
        who: ["visiting"],
        visa: "yes",
        sources: ["who-needs-a-visa", "visa-d"],
        link: ["/before-arrival/", "Visas"],
      },
      {
        title: "Decide where to apply",
        text: "You can enter without a visa, so you may apply for the permit at a police station in Croatia as well as at an embassy. Ask whether you may start work before it is granted; assume that you may not.",
        actor: "You",
        who: staff,
        visa: "no",
        sources: ["residence-where-to-apply"],
        link: ["/before-arrival/", "Visas"],
      },
      {
        title: "Work out how much money to bring",
        text: "You will pay rent, a deposit and daily costs before your first salary. Ask payroll for the first payment date, then use it in the budget calculator.",
        actor: "You",
        who: all,
        sources: ["tenancy-agreement"],
        link: ["/money/#budget", "Budget calculator"],
      },
    ],
  },
  {
    title: "When you arrive",
    steps: [
      {
        title: "Register your address with the police",
        text: "Bring a written tenancy agreement. Some official English pages still give the old three-day deadline.",
        actor: "You",
        time: "Within 15 days of entering",
        who: staff,
        sources: ["residence-address-registration", "tenancy-agreement"],
        link: ["/first-30-days/", "First 30 days"],
      },
      {
        title: "Get your biometric residence card",
        text: "The police take a photo, fingerprints and a signature. Check the dates and permit type when you collect the card.",
        actor: "You",
        time: "Within 30 days of the start of a long-stay visa",
        who: staff,
        sources: ["visa-d", "residence-fees"],
        link: ["/first-30-days/", "First 30 days"],
      },
      {
        title: "Get an OIB",
        text: "This is the personal number used for pay, tax, banking and contracts. It is issued through the police when you register residence, or by the Tax Administration for other reasons.",
        actor: "You, or a proxy",
        who: all,
        sources: ["oib-foreigners"],
        link: ["/first-30-days/", "First 30 days"],
      },
      {
        title: "Open a bank account",
        text: "Give the details to payroll as early as you can.",
        actor: "You",
        who: staff,
        sources: ["basic-bank-account"],
        link: ["/first-30-days/", "First 30 days"],
      },
      {
        title: "Check your health insurance",
        text: "Employees are insured through their job. Confirm with HR that you have been registered with HZZO, then choose a family doctor.",
        actor: "Employer, then you",
        who: staff,
        sources: ["hzzo-registration", "choosing-gp"],
        link: ["/health-insurance/", "Health insurance"],
      },
      {
        title: "Keep proof of your insurance",
        text: "For a short visit, carry travel or home-country cover. For a longer stay without a job in Croatia, you may have to join HZZO.",
        actor: "You",
        who: ["visiting"],
        sources: ["hzzo-registration"],
        link: ["/health-insurance/", "Health insurance"],
      },
      {
        title: "Enrol in the doctoral programme",
        text: "Assistants have both the right and the duty to enrol, and the employer pays for it. If you work at an institute, you enrol at a university.",
        actor: "You and the university",
        who: ["phd"],
        sources: ["phd-post-classification"],
        link: ["/phd/", "PhD candidates"],
      },
    ],
  },
  {
    title: "During your stay",
    steps: [
      {
        title: "Renew in good time",
        text: "The deadline depends on the permit: 30 days before expiry for a stay and work permit, 60 days for a research or study permit.",
        actor: "You, with the institution",
        time: "30 or 60 days before expiry",
        who: staff,
        sources: ["stay-and-work-researchers", "residence-renewal"],
        link: ["/permits/", "Compare the permits"],
      },
      {
        title: "Plan your travel days",
        text: "Short stays are counted across the whole Schengen area, not only Croatia: 90 days in any 180.",
        actor: "You",
        who: ["visiting"],
        sources: ["schengen-90-180"],
        link: ["/visiting/", "Short and long visits"],
      },
    ],
  },
  {
    title: "When it ends",
    steps: [
      {
        title: "Choose your next step early",
        text: "Extending, changing employer, looking for work, moving to another country and going home have different deadlines. Some fall two months before your permit expires.",
        actor: "You",
        time: "Start four to six months ahead",
        who: staff,
        sources: ["job-end-notice", "residence-after-research"],
        link: ["/end-of-contract/", "End of contract"],
      },
      {
        title: "Leave within your permitted days",
        text: "A short stay cannot be turned into a long one by staying on. Leave the Schengen area before your days or your visa run out.",
        actor: "You",
        who: ["visiting"],
        sources: ["schengen-90-180"],
        link: ["/visiting/", "Short and long visits"],
      },
    ],
  },
];
