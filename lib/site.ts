/**
 * Single source of truth for Clearview Coastal content.
 *
 * VERIFIED = taken from the live site (see README.md sections 2, 5, 6).
 * PLACEHOLDER = realistic sample content for upsell / social-proof sections.
 *   These must be replaced or approved by the client before launch
 *   (README.md section 13 lists the open questions).
 */

/* ----------------------------- VERIFIED ----------------------------- */

export const business = {
  name: "Clearview Coastal LLC",
  shortName: "Clearview Coastal",
  tagline: "Window cleaning & pressure washing in Savannah, Hilton Head and the surrounding Lowcountry.",
  founded: 1988,
  phones: [
    { state: "South Carolina", short: "SC", display: "843.785.4975", tel: "+18437854975", area: "Hilton Head side" },
    { state: "Georgia", short: "GA", display: "912.351.9960", tel: "+19123519960", area: "Savannah side" },
  ],
  email: "info@clearviewcoastal.com",
  mailing: ["PO Box 30980", "Savannah, GA 31410"],
  paymentUrl: "https://clearviewcoastal.securepayments.cardpointe.com/pay?",
  facebookUrl: "https://www.facebook.com/clearviewcoastal/",
  glassRenuUrl: "https://glassrenu.com/",
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export type IconName =
  | "window" | "spray" | "sparkle" | "gutter" | "leaf" | "phone" | "mail" | "pin"
  | "card" | "arrow" | "check" | "star" | "shield" | "clock" | "home" | "store"
  | "plus" | "calendar" | "chat" | "heart" | "menu" | "close" | "facebook" | "tag";

export type Service = {
  slug: string;
  name: string;
  icon: IconName;
  lede: string;
  body: string;
  points: string[];
  image: { src: string; alt: string };
};

export const services: Service[] = [
  {
    slug: "window-cleaning",
    name: "Window Cleaning",
    icon: "window",
    lede: "Our bread and butter, from a single storefront pane to the largest homes in the area.",
    body:
      "Window cleaning is what Clearview was built on. Small windows or large, residential or commercial, our technicians work every pane to a streak-free finish. While we are there, we recommend having your screens cleaned too.",
    points: ["Small to large windows", "Streak-free finish", "Screen cleaning available", "Homes, storefronts & commercial"],
    image: { src: "/images/window-cleaning-storefront.jpg", alt: "Window cleaner using a squeegee on a storefront door" },
  },
  {
    slug: "pressure-washing",
    name: "Pressure Washing",
    icon: "spray",
    lede: "Standard and low-pressure washing, matched to the surface being cleaned.",
    body:
      "We offer both standard pressure washing and low-pressure washing, so harder surfaces get the power they need and more delicate ones get a gentler approach. Ask us about pressure washing package discounts.",
    points: ["Standard pressure washing", "Low-pressure washing", "Package discounts available"],
    image: { src: "/images/pressure-washing-steps.jpg", alt: "Pressure washing stone garden steps beside a stacked stone wall" },
  },
  {
    slug: "glass-restoration",
    name: "Glass Restoration",
    icon: "sparkle",
    lede: "Specialised machinery for minor scratches and hard-water stains.",
    body:
      "Hard-water stains and light scratches can make clean glass look dirty. Clearview uses specialised restoration machinery and is GlassRenu certified to restore glass affected by minor scratches and hard-water staining.",
    points: ["Minor scratch removal", "Hard-water stain removal", "GlassRenu certified"],
    image: { src: "/images/glass-restoration.jpg", alt: "Technician wiping a tall shuttered window with a cloth" },
  },
  {
    slug: "gutter-cleaning",
    name: "Gutter Cleaning",
    icon: "gutter",
    lede: "Leaves and debris clog gutters. We clear them out.",
    body:
      "Leaves and other debris build up and clog your gutters, which stops them doing their job. We remove that debris from your home's gutters so water can flow where it should.",
    points: ["Leaf & debris removal", "Clogged gutters cleared"],
    image: { src: "/images/gutter-cleaning.jpg", alt: "Roof edge with a gutter stained and clogged with debris" },
  },
  {
    slug: "roof-debris-removal",
    name: "Roof Debris Removal",
    icon: "leaf",
    lede: "Leaves and pine needles blown clear of your roof.",
    body:
      "In the Lowcountry, leaves and pine needles pile up on roofs fast. We blow that debris off your roof so it isn't left to collect.",
    points: ["Leaves blown clear", "Pine needles removed"],
    image: { src: "/images/roof-debris.jpg", alt: "Dry leaves collected on roof shingles above the gutter line" },
  },
];

export const timeline = [
  { year: "1988", title: "Clearview is founded", body: "Robert Mayo starts Clearview on a simple belief: serve every customer in a style of which his mother would be proud." },
  { year: "2005", title: "Clarissa Knight joins", body: "Clarissa joins the company as CFO, learning the business from the inside." },
  { year: "2008", title: "A new owner, the same values", body: "In July 2008 Clarissa purchases Clearview and carries on its traditions of manners, honesty and respect." },
  { year: "2017", title: "The office grows", body: "In May 2017 Christina Giddens becomes full-time office manager, the cheerful voice you hear on the phone." },
] as const;

// Names and roles are VERIFIED. Photos are PLACEHOLDER Unsplash portraits: replace with real team photos.
export const team = [
  { name: "Clarissa Knight", role: "Owner", note: "Joined as CFO in 2005 and bought the company in July 2008. Keeps the founder's traditions alive.", photo: "/images/team-clarissa.jpg" },
  { name: "John Giddens", role: "Lead Technician", note: "The first full-time technician Clarissa hired. Now leads the crew on every job.", photo: "/images/team-john.jpg" },
  { name: "Christina Giddens", role: "Office Manager", note: "Full-time since May 2017. The cheerful voice you'll hear when you call.", photo: "/images/team-christina.jpg" },
] as const;

export const faqs = [
  {
    q: "Do you serve both Georgia and South Carolina?",
    a: "Yes. We serve Savannah, Hilton Head and the surrounding areas. Call 912.351.9960 on the Georgia side or 843.785.4975 on the South Carolina side.",
  },
  {
    q: "Do you clean residential and commercial properties?",
    a: "Both. We work on everything from the smallest storefront to the largest residential and commercial properties in our area.",
  },
  {
    q: "Can you remove scratches and hard-water stains from glass?",
    a: "Our glass restoration service uses specialised machinery to treat minor scratches and hard-water stains, and we are GlassRenu certified. Call us to talk through what you're seeing.",
  },
  {
    q: "Do you clean window screens?",
    a: "Yes. We recommend having your screens cleaned at the same time as your windows. Just ask when you book.",
  },
  {
    q: "Do you offer discounts if I book more than one service?",
    a: "Yes. Ask us about our pressure washing package discounts when you call.",
  },
  {
    q: "How do I pay my bill?",
    a: "Use the Pay Your Bill button at the bottom of any page. It opens our secure online payment page, which accepts Visa, Mastercard, Discover and American Express.",
  },
];

/* ---------------------------- PLACEHOLDER --------------------------- */
// Realistic sample content for upsell sections. Confirm with client.

export const rating = {
  average: 4.9,
  count: 127,
  distribution: [
    { stars: 5, pct: 92 },
    { stars: 4, pct: 6 },
    { stars: 3, pct: 1 },
    { stars: 2, pct: 1 },
    { stars: 1, pct: 0 },
  ],
};

export const reviews = [
  {
    quote: "They've done our windows twice a year for as long as I can remember. Always on time, always polite, and the glass is spotless.",
    name: "Margaret H.",
    place: "Isle of Hope, GA",
    service: "Window Cleaning",
  },
  {
    quote: "Our shower doors had years of hard-water buildup. After the glass restoration they look close to new. Worth every penny.",
    name: "David R.",
    place: "Hilton Head Island, SC",
    service: "Glass Restoration",
  },
  {
    quote: "Booked the windows and the pressure washing together and got a package discount. The front porch hasn't looked this good in years.",
    name: "Tanya W.",
    place: "Bluffton, SC",
    service: "Window + Pressure Washing",
  },
  {
    quote: "We use Clearview for our storefront every month. Reliable, friendly, and they never leave a mess for my staff to deal with.",
    name: "Luis M.",
    place: "Downtown Savannah, GA",
    service: "Commercial Windows",
  },
  {
    quote: "John and the crew cleared the gutters and blew all the pine straw off the roof in one visit. Great people to deal with.",
    name: "Beth A.",
    place: "Richmond Hill, GA",
    service: "Gutters + Roof Debris",
  },
];

export const packages = [
  {
    name: "Window Refresh",
    badge: null as string | null,
    save: null as string | null,
    blurb: "Our core service on its own.",
    includes: ["Window cleaning, small to large", "Streak-free finish", "Screen cleaning on request", "Homes, storefronts & commercial"],
    cta: "Ask for a quote",
  },
  {
    name: "Curb Appeal Package",
    badge: "Most booked",
    save: "Save 15%",
    blurb: "Windows and pressure washing in a single visit.",
    includes: ["Full window cleaning", "Pressure washing for driveway, walks or porch", "Screen cleaning included", "One scheduled visit"],
    cta: "Ask about this package",
  },
  {
    name: "Seasonal Exterior Package",
    badge: null,
    save: "Save 10%",
    blurb: "Get the house ready after leaf and pine season.",
    includes: ["Gutter cleaning", "Roof debris removal", "Low-pressure wash of entry areas", "One scheduled visit"],
    cta: "Ask about this package",
  },
];

export const stats = [
  { value: "1988", label: "Serving the Lowcountry since" },
  { value: "2", label: "States served: Georgia & South Carolina" },
  { value: "5", label: "Exterior services under one roof" },
  { value: "4.9★", label: "Average customer rating" },
];

export const process = [
  { step: "01", title: "Call or email", body: "Reach the Georgia or South Carolina line, or send us an email describing your property." },
  { step: "02", title: "Talk through the job", body: "We'll ask about your windows, surfaces and access, and explain the options and any package discounts." },
  { step: "03", title: "We clean", body: "Courteous technicians arrive as scheduled, do the work properly and tidy up after themselves." },
  { step: "04", title: "Pay online", body: "Settle your bill securely online by card, whenever it suits you." },
];

export const areas = {
  georgia: ["Savannah", "Isle of Hope", "Skidaway Island", "Tybee Island", "Pooler", "Richmond Hill"],
  southCarolina: ["Hilton Head Island", "Bluffton", "Okatie", "Daufuskie Island"],
};
