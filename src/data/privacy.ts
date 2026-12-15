import { contact } from "./site";

/**
 * Privacy notice — DRAFT for the client's review (and legal review if required).
 * Written with the Nigeria Data Protection Act 2023 in mind. Details in [[ ]] must
 * be supplied before launch.
 */
export const privacy = {
  pending: "Draft privacy notice — client (and, if required, legal adviser) to review",
  updated: "[[Effective date]]",
  sections: [
    {
      heading: "Who we are",
      body: [
        "This website is operated by H.H. Marine & Logistics Ltd (RC 393757), 6A Hinderer Street, off Oduduwa Road, GRA Apapa, Lagos, Nigeria. We are responsible for the personal information you submit through this website.",
      ],
    },
    {
      heading: "Information we collect",
      body: [
        "When you use our quote or contact forms we collect the details you choose to provide: your name, company or organisation, email address, phone number, the service you are interested in, and the content of your message.",
        "We do not use this website to sell products, take payments or create user accounts.",
      ],
    },
    {
      heading: "How we use your information",
      body: [
        "We use the information you submit only to respond to your enquiry, prepare any quotation you request and keep a record of our correspondence with you. We do not sell your information or use it for unrelated marketing.",
      ],
    },
    {
      heading: "Service providers",
      body: [
        "To operate the website and deliver your enquiry to us, we use a small number of service providers: website hosting and spam protection (Cloudflare) and email delivery (Resend). They process information on our behalf only for these purposes.",
      ],
    },
    {
      heading: "How long we keep it",
      body: ["We keep enquiry correspondence only for as long as we need it to respond to you, to manage any resulting engagement or to meet a legal obligation."],
    },
    {
      heading: "Your rights",
      body: [
        "Under the Nigeria Data Protection Act 2023 you may ask to access, correct or delete the personal information we hold about you, or object to its use. To make a request, contact us using the details below.",
      ],
    },
    {
      heading: "Contact",
      body: [`For any privacy question or request, email ${contact.email} or write to us at the address above.`],
    },
  ],
};
