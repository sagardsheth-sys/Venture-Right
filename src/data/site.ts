// All the words on the site live here, so you can edit copy without touching layout.
//
// PLACEHOLDERS: any value set to `null` shows up on the site as a yellow, dashed
// highlight with a hint, so nothing unfinished can slip through unnoticed.
// Replace each `null` with the real text (in quotes) and the highlight disappears.
// Do not publish invented clients, testimonials, numbers or certifications.

export type IconName =
  | 'box' | 'check' | 'gear' | 'pack' | 'flask' | 'truck' | 'link'
  | 'sign' | 'cash' | 'alert' | 'grid' | 'x' | 'ok';

export const contact = {
  /** e.g. 'hello@ventureright.com' */
  email: null as string | null,
  /** e.g. '+1 (555) 123-4567' */
  phone: null as string | null,
  /** Calendly or other booking URL. When set, every "Book a call" button links to it. */
  bookingUrl: null as string | null,
  /** e.g. 'Austin, Texas' */
  location: null as string | null,
};

export const meta = {
  title: 'Venture Right | Custom ERP for regulated manufacturers',
  description:
    'Venture Right builds custom ERP systems for small and mid-size manufacturers in regulated industries: lot traceability, audit-ready quality records and financials in one system, shaped around how your plant runs.',
};

export const hero = {
  title: 'ERP built by people who have run the plant floor.',
  lede: 'Venture Right builds custom ERP systems for small and mid-size manufacturers in regulated industries. Traceability, quality records and financials in one system, shaped around how your plant actually runs.',
  aside:
    'Off-the-shelf ERP makes you change your process to fit the software. We configure a proven core to fit your process, then stay on to keep it running.',
};

/** The sample lot trace in the hero. Clearly labelled on the page as a sample. */
export const trace = {
  lot: 'FG-24-0193',
  steps: [
    { icon: 'box', title: 'Received', id: 'RM-24117', sig: 'Supplier CoA attached', stamp: 'Accepted' },
    { icon: 'check', title: 'Incoming QC', id: 'IQ-0558', sig: 'Inspector e-signed', stamp: 'Pass' },
    { icon: 'gear', title: 'Batch made', id: 'WO-5521', sig: 'Operator and lead signed', stamp: 'Complete' },
    { icon: 'flask', title: 'QC release', id: 'QR-2071', sig: 'QA approved', stamp: 'Released' },
    { icon: 'pack', title: 'Packed', id: 'FG-24-0193', sig: 'Labels verified', stamp: 'Verified' },
    { icon: 'truck', title: 'Shipped', id: 'SO-3390', sig: 'Customer and date logged', stamp: 'Shipped' },
  ] satisfies { icon: IconName; title: string; id: string; sig: string; stamp: string }[],
};

export const changes = [
  { title: 'Answer a recall question in minutes', text: 'Trace any lot backward to its supplier and forward to every customer who received it.' },
  { title: 'Walk into an audit with records ready', text: 'Electronic signatures, audit trails and controlled records captured as work happens, not reconstructed later.' },
  { title: 'Close the month without the spreadsheet scramble', text: 'Inventory, production and costing post to the books from the same system the floor uses.' },
];

export const capabilities: { icon: IconName; title: string; text: string }[] = [
  { icon: 'link', title: 'Lot traceability', text: 'Full genealogy from raw material to customer, ready for a mock recall or a real one.' },
  { icon: 'sign', title: 'Audit-ready records', text: 'Audit trails, electronic signatures and document control captured as part of the work.' },
  { icon: 'alert', title: 'Quality built in', text: 'Inspections, nonconformances, deviations and CAPA linked to the lots and orders they touch.' },
  { icon: 'box', title: 'Inventory you can trust', text: 'Real-time stock, WIP and expiry by lot and location, so the numbers match the shelf.' },
  { icon: 'cash', title: 'Faster financial close', text: 'Production and costing flow straight to the books, with true cost by batch and product.' },
  { icon: 'grid', title: 'Fits your process', text: 'Your workflows, your forms, your terminology. Integrates with the accounting and tools you already use.' },
];

export const compare = {
  them: [
    'Big-name ERP: a year or more to implement, and your process bends to the software',
    'Spreadsheets and paper: cheap to start, painful at audit time',
    'Generic software agencies: good code, little sense of how a plant runs',
    'Paying for hundreds of modules you will never use',
  ],
  us: [
    'Built by operators who have run production, quality and finance',
    'A proven core configured to your plant, not a blank-page build',
    'AI-assisted development gets you live in weeks',
    'One team for setup and ongoing support, with no hand-off to strangers',
  ],
};

/** Timelines are drafts: confirm them, then set `timelinesConfirmed` to true to remove the highlight. */
export const timelinesConfirmed = false;
export const steps = [
  { when: 'Week 1–2', title: 'Walk the floor', text: 'We map how material, work and records actually move, and find where time and audit risk are being lost.' },
  { when: 'Week 2–6', title: 'Configure the core', text: 'Your products, routings, specs, forms and approvals are set up on our ERP core, with custom pieces where you need them.' },
  { when: 'Week 6–10', title: 'Migrate and go live', text: 'We move your data, train your team on the floor and run alongside you through the first weeks.' },
  { when: 'Ongoing', title: 'Support and improve', text: 'A monthly plan covers support, changes and new capabilities as your business grows.' },
];

export const industries = [
  'Dietary supplements and nutraceuticals',
  'Medical devices and device contract manufacturing',
  'Pharmaceuticals',
  'Food and beverage',
  'Cosmetics and personal care',
  'Aerospace and defense',
  'Specialty chemicals',
  'Contract manufacturing',
];

export const regulatoryNote =
  'Designed to support the record-keeping that frameworks such as FDA 21 CFR Part 11, 21 CFR Part 111 for supplements, ISO 13485, ISO 9001, AS9100 and FSMA call for: audit trails, electronic signatures, document control, lot genealogy and CAPA. Validation and certification remain with each manufacturer; we help you get the evidence together.';

/** Real results from your own plants only. Leave as null until you have the numbers. */
export const results: { headline: string | null; detail: string | null; hint: string }[] = [
  { headline: null, detail: null, hint: 'e.g. how much faster month-end close got, and at which company or type of company' },
  { headline: null, detail: null, hint: 'e.g. time to complete a mock recall or lot trace, before and after' },
  { headline: null, detail: null, hint: 'e.g. audit outcome, inventory accuracy or hours saved each week' },
];

export const founder = {
  name: 'Sagar',
  role: 'founder',
  /** Drafted for you; edit it into your own words. */
  quote:
    'I built Venture Right’s ERP first for my own companies, because nothing on the market fit how we actually make things. Now we build it for other manufacturers.',
  /** Your background: years in operations, engineering and development, companies and industries, your role in each. */
  bio: null as string | null,
  /** Put a 4:5 portrait in /public (e.g. /public/founder.jpg) and set this to '/founder.jpg'. */
  photo: null as string | null,
};

export const plans: { tag: string; title: string; summary: string; items: string[]; price: string | null; highlight?: boolean }[] = [
  {
    tag: 'Start here',
    title: 'Operations assessment',
    summary: 'A short, fixed-fee engagement.',
    items: ['On-site or remote walk-through', 'Map of gaps in traceability, quality and costing', 'A clear recommendation, including when not to build'],
    price: null,
  },
  {
    tag: 'Most common',
    title: 'ERP setup',
    summary: 'A fixed-scope build on our core.',
    items: ['Configuration to your process', 'Data migration and integrations', 'Training and go-live support'],
    price: null,
    highlight: true,
  },
  {
    tag: 'After go-live',
    title: 'Ongoing support',
    summary: 'A monthly plan.',
    items: ['Support from the team that built it', 'Changes and new features', 'Help preparing for audits'],
    price: null,
  },
];
