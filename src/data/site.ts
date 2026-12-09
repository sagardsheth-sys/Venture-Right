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
  email: 'sagar@ventureright.app' as string | null,
  phone: '435-503-2538' as string | null,
  /** Who answers the phone number above. */
  phoneName: 'Rob Willoughby',
  /** Calendly or other booking URL. When set, every "Book a call" button links to it. */
  bookingUrl: null as string | null,
  location: 'Michigan, USA' as string | null,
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

/**
 * Screens rebuilt from the ERP systems running in our own plants.
 * Company, customer and people names and every figure here are invented on purpose:
 * never paste real data from those systems into this file.
 */
export const screens = {
  ops: {
    side: ['Action list', 'Dashboard', 'Production', 'Quality', 'Document control', 'Planning', 'Maintenance', 'Purchasing'],
    on: 1,
    url: 'erp / dashboard',
    kpis: [
      { label: 'Open production jobs', value: '412', note: '38 due this week' },
      { label: 'Active part numbers', value: '3,180' },
      { label: 'Open NCRs', value: '14', note: '2 awaiting disposition' },
      { label: 'On-time delivery, 90 days', value: '91%', tone: 'g', note: 'up 4 pts' },
    ],
    weeks: [['Oct 19', 1900], ['Oct 26', 2150], ['Nov 2', 2050], ['Nov 9', 2400], ['Nov 16', 2600], ['Nov 23', 2250], ['Nov 30', 2500], ['Dec 7', 1300]] as [string, number][],
    customers: [['Northbeam Surgical', 980], ['Halden Orthopedics', 610], ['Corvane Medical', 240], ['Tessel Aero', 150], ['Wrenfield Labs', 90]] as [string, number][],
  },
  lead: {
    side: ['Leadership', 'Daily plan', 'Status board', 'Ship plan', 'Work centers', 'Hot list', 'Vendors', 'Inventory'],
    on: 0,
    url: 'erp / leadership',
    kpis: [
      { label: 'Open backlog', value: '$1.2M', note: '164 jobs' },
      { label: 'Bookings, 30 days', value: '$310k', tone: 'g', note: 'up 12%' },
      { label: 'Past due', value: '$96k', tone: 'r', note: '18 jobs' },
      { label: 'WIP completion', value: '62%', note: 'ops scanned this week' },
    ],
    /** station, $k waiting, parts, avg wait, $k past due */
    bottlenecks: [['Mill cell 2', 62, 28, '19 d', 31], ['Laser marking', 48, 74, '26 d', 22], ['Saw and raw stock', 21, 12, '9 d', 8], ['Final assembly', 17, 10, '6 d', 0], ['Lathe cell', 14, 9, '5 d', 0]] as [string, number, number, string, number][],
  },
  qa: {
    side: ['Overview', 'Scorecard', 'NCRs', 'Corrective actions', 'Returns', 'Supplier quality', 'Activity'],
    on: 2,
    url: 'erp / quality / ncrs',
    kpis: [
      { label: 'NCRs, 12 months', value: '148', note: '131 internal, 17 supplier' },
      { label: 'Units affected', value: '1,260' },
      { label: 'Scrap cost', value: '$14.8k' },
      { label: 'Awaiting MRB', value: '3', tone: 'r' },
    ],
    failures: [['Insufficient potting', 212], ['Wrong program selected', 140], ['Routing error', 96], ['Low weld energy', 71], ['Damaged in handling', 58]] as [string, number][],
    ncrs: [['NCR-3104', 'PX-1182-B', 12, 'Rework', 'open'], ['NCR-3103', 'PX-2045-A', 2, 'Scrap', 'open'], ['NCR-3101', 'HM-0907-C', 5, 'Use as is', 'closed'], ['NCR-3098', 'PX-1182-B', 8, 'Scrap', 'closed']] as [string, string, number, string, string][],
  },
};

export const teamQuote =
  'We built this ERP first for our own companies, because nothing on the market fit how we actually make things. Now we build it for other manufacturers.';

export const team = [
  {
    name: 'Sagar Sheth',
    role: 'Co-founder',
    photo: '/team/sagar.jpg',
    linkedin: 'https://www.linkedin.com/in/sagarsheth/',
    bio: 'Sagar has run manufacturing businesses for nearly two decades. Since 2008 he has been CEO of Moebius, a precision orthopedic implant manufacturer in Lansing, Michigan, and he is also President of Maxi Grip, which builds hydraulic workholding, automation and robotic controls. He started at General Motors as a release and quality engineer, then moved into global purchasing. He holds an MS in Aerospace Engineering from the University of Minnesota and a Manufacturing Engineering certificate from Purdue, and he designed the ERP systems his companies run on today.',
  },
  {
    name: 'Rob Willoughby',
    role: 'Co-founder',
    photo: '/team/rob.jpg',
    linkedin: 'https://www.linkedin.com/in/rob-willoughby-b522b14/',
    bio: 'Rob brings about 25 years of orthopedic device experience across quality, manufacturing engineering and product development. He spent more than two decades at Ortho Development, from quality and manufacturing engineer to product development and strategic manufacturing engineering manager. He then led concurrent engineering at Vilex and earlier ran quality control at Orthofix. Today he is VP of Quality and New Business Development at Moebius. Having worked on the OEM side, he knows what regulated manufacturers and their customers need from their systems: FMEA, verification and validation, and records that stand up to an audit.',
  },
];

export const plans: { tag: string; title: string; summary: string; items: string[]; highlight?: boolean }[] = [
  {
    tag: 'Start here',
    title: 'Operations assessment',
    summary: 'A short, fixed-fee engagement.',
    items: ['On-site or remote walk-through', 'Map of gaps in traceability, quality and costing', 'A clear recommendation, including when not to build'],
  },
  {
    tag: 'Most common',
    title: 'ERP setup',
    summary: 'A fixed-scope build on our core.',
    items: ['Configuration to your process', 'Data migration and integrations', 'Training and go-live support'],
    highlight: true,
  },
  {
    tag: 'After go-live',
    title: 'Ongoing support',
    summary: 'A monthly plan.',
    items: ['Support from the team that built it', 'Changes and new features', 'Help preparing for audits'],
  },
];
