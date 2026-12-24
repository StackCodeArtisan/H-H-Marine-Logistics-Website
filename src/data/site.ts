/**
 * Company facts used across the website.
 * Sources: client company profile (Nov 2026) and company letterhead.
 * See src/types/content.ts for the [[placeholder]] and `pending` conventions.
 */

export const company = {
  name: "H.H. Marine & Logistics Ltd",
  shortName: "HH Marine",
  formerName: "HH Nigeria Ltd",
  tagline: "Strategy & Execution", // letterhead
  rcNumber: "393757", // profile
  registered: "October 2000", // profile
  registeredYear: 2000,
  registrar: "Corporate Affairs Commission",
  location: "Apapa, Lagos",
  coordinates: "06°27′N 003°22′E", // Apapa — decorative chart reference
  /** Hero supporting statement (official company positioning). */
  description:
    "H.H. Marine & Logistics Ltd provides marine and logistics operations alongside integrated marine, port, coastal and water engineering consultancy for public and private sector clients.",
  /** Default meta description. */
  metaDescription:
    "Marine operations, shipping, stevedoring services, maritime consulting and engineering & technical consultancy in Lagos, Nigeria. H.H. Marine & Logistics Ltd has been registered with the CAC since October 2000.",
} as const;

export const contact = {
  pending: "Taken from the company letterhead — client to confirm details are current",
  phoneDisplay: "+234 803 727 7333",
  phoneHref: "tel:+2348037277333",
  phones: [
    { display: "+234 803 727 7333", href: "tel:+2348037277333" },
    { display: "+234 707 2733 265", href: "tel:+2347072733265" },
  ],
  whatsappNumber: "2348080876684",
  whatsappDisplay: "+234 808 0876 684",
  email: "hhmarinelogistics@gmail.com",
  addressLines: ["6A Hinderer Street, off Oduduwa Road", "by Comet Shipping, GRA Apapa", "Lagos, Nigeria"],
  addressShort: "GRA Apapa, Lagos",
  businessHours: "[[Business hours]]",
} as const;

export const whatsappLink = (message = "Hello H.H. Marine & Logistics, I would like to make an enquiry.") =>
  `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(message)}`;

/** Add entries once the client supplies official profiles, e.g.
 *  { label: "LinkedIn", href: "https://www.linkedin.com/company/…", icon: "linkedin" } */
export const social: { label: string; href: string; icon: "linkedin" | "facebook" | "instagram" | "x" }[] = [];

export const documents = {
  /** NOTE: the supplied PDF contains typos — replace with a corrected version before launch. */
  companyProfile: "/docs/hh-marine-company-profile.pdf",
} as const;

export const credit = { name: "Tesselix LTD", href: "[[Tesselix website URL]]" } as const;
