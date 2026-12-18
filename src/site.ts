export const SITE_NAME = "Study & Research in Croatia";
export const REPO = "https://github.com/hrishis0218/Study-and-Research-in-Croatia";

// While true, every page shows the draft notice and asks search engines not to index it.
// Set to false only after a named person has reviewed the published pages.
export const DRAFT = true;

const base = import.meta.env.BASE_URL.replace(/\/$/, "");
export const url = (path: string) => `${base}${path}`;

export const NAV = [
  {
    title: "Plan",
    links: [
      ["/route/", "Your route"],
      ["/phd/", "PhD candidates"],
      ["/postdoc/", "Postdocs"],
      ["/visiting/", "Visiting researchers"],
      ["/before-you-accept/", "Before you accept"],
    ],
  },
  {
    title: "Arrive",
    links: [
      ["/permits/", "Permits"],
      ["/before-arrival/", "Before arrival"],
      ["/first-30-days/", "First 30 days"],
      ["/health-insurance/", "Health insurance"],
    ],
  },
  {
    title: "Live and leave",
    links: [
      ["/money/", "Pay and budget"],
      ["/family/", "Family"],
      ["/end-of-contract/", "End of contract"],
    ],
  },
  {
    title: "Look up",
    links: [
      ["/institutions/", "Institutions"],
      ["/words/", "Croatian words"],
      ["/sources/", "Sources"],
      ["/about/", "About"],
    ],
  },
] as const;
