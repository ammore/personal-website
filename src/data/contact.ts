// Single source of truth for contact info and external profile links.
// Used by the homepage Contact section and the resume (page + PDF).
// Change a link here and everything updates; src/__tests__/links.test.ts
// fails if any of these URLs is hard-coded somewhere else.

export const contact = {
  phone: "585-797-7879",
  email: "amanda.m.moreland@gmail.com",
  location: "California",
  linkedin: {
    url: "https://www.linkedin.com/in/ammoreland/",
    display: "linkedin.com/in/ammoreland",
  },
  website: {
    url: "https://amandamore.land",
    display: "amandamore.land",
  },
  github: {
    url: "https://github.com/ammore",
    display: "github.com/ammore",
  },
} as const;

export const mailtoHref = `mailto:${contact.email}`;
