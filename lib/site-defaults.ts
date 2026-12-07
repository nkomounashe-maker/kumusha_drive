import { COMPANY } from "@/lib/constants";

export const DEFAULT_SITE = {
  id: "main",
  name: COMPANY.name,
  tagline: COMPANY.tagline,
  phone: COMPANY.phone,
  phoneAlt: COMPANY.phoneAlt,
  email: COMPANY.email,
  city: COMPANY.city,
  address: COMPANY.address,
  whatsapp: COMPANY.whatsapp,
  facebookUrl: "https://facebook.com",
  instagramUrl: "https://instagram.com",
  footerBlurb:
    "Kumusha Drive hires sleek mid-SUVs and executive sedans for Zimbabweans in the diaspora and corporate travellers. Touch down, collect the keys, drive home in style.",
  homeKicker: "MID-SUVS & EXECUTIVE SEDANS",
  homeHeadline: "COME HOME. DRIVE ON YOUR TERMS.",
  homeIntro:
    "Built for Zimbabweans in the diaspora and corporate travellers. Touch down, collect a sleek mid-SUV or premium sedan, and take the highway to family — or the boardroom — without the usual hire-car hassle.",
  whyTitle: "WHY CHOOSE KUMUSHA DRIVE?",
};

export const DEFAULT_PAGES: { slug: string; title: string; subtitle: string; body: string }[] = [
  {
    slug: "about",
    title: "ABOUT KUMUSHA DRIVE",
    subtitle: "Kumusha means home. We hire cars the way we would want to be treated when we fly back.",
    body: `Kumusha Drive is a Zimbabwean car hire company based in Harare. We serve people coming home from the diaspora and corporate clients who need a calm, well-presented vehicle from the moment they land.

Our strength is sleek mid-SUVs and premium sedans — the cars that feel right on Harare tar, Bulawayo suburbs, and the highway to family. We are growing our 4×4 category for guests who need extra clearance.

Book online in under two minutes. We deliver to RG Mugabe and Joshua Mqabuko Nkomo International Airports, monitor delayed flights, and quote in US dollars with card payment in GBP, USD, ZAR or AUD.`,
  },
  {
    slug: "terms",
    title: "TERMS & CONDITIONS",
    subtitle: "",
    body: `By submitting a booking request with Kumusha Drive you agree that the hire is subject to vehicle availability, a valid licence, and our rental policy. We may decline a booking if the vehicle is already reserved or if driver details cannot be verified.

The renter is responsible for the vehicle from collection until return, including traffic fines, tolls, and damage not covered by insurance excess. Off-road use is permitted only on graded roads unless a 4x4 hire was agreed in writing.

Payment is accepted only from a logged-in customer account that matches the booking email. That account is the record we use for payment verification, fraud checks, and support tickets after the hire.

These terms are governed by the laws of Zimbabwe. Contact bookings@kumushadrive.co.zw for a full contract before collection if you need it in writing.`,
  },
  {
    slug: "privacy",
    title: "PRIVACY POLICY",
    subtitle: "",
    body: `We collect your name, phone, email, licence number and trip dates only to process your hire. Booking records are stored securely and accessed by Kumusha Drive staff.

We do not sell personal data. Payment details are not collected on this website. You may ask us to update or delete a booking enquiry by emailing bookings@kumushadrive.co.zw.`,
  },
  {
    slug: "rental-policy",
    title: "RENTAL POLICY",
    subtitle: "",
    body: `Drivers must be 23 or older with at least two years’ licensed experience. Pay the hire in full to guarantee the vehicle. A security deposit may still be required at collection and is refunded after inspection.

Daily rates include standard insurance with an excess. Super cover can be quoted on request. Mileage on Zimbabwe highways, suburban roads and paved city routes is unlimited unless a special package is agreed. Off-road and heavy dirt-road use must be cleared with us before you travel.

Cancellations more than 48 hours before pick-up are free. Later cancellations may attract a one-day charge. No-shows are billed one day plus any one-way fees already committed.`,
  },
  {
    slug: "contact",
    title: "CONTACT US",
    subtitle: "Call or WhatsApp about airport handover, corporate hire, or whether a route suits our fleet.",
    body: "",
  },
  {
    slug: "vehicles",
    title: "OUR VEHICLES",
    subtitle: "Sleek mid-SUVs and executive sedans for diaspora and corporate travel. Daily, monthly and long-term hire.",
    body: "",
  },
  {
    slug: "services",
    title: "SERVICES",
    subtitle: "Airport-ready hire for returning Zimbabweans and corporate travellers.",
    body: "",
  },
  {
    slug: "locations",
    title: "LOCATIONS",
    subtitle: "Free airport delivery at RG Mugabe and Joshua Mqabuko Nkomo International. City pick-up across Zimbabwe.",
    body: "",
  },
  {
    slug: "faq",
    title: "FAQ",
    subtitle: "Straight answers for diaspora and corporate travellers.",
    body: "",
  },
  {
    slug: "book",
    title: "BOOK A VEHICLE",
    subtitle: "Reserve in under two minutes. Log in with the same email, then pay by EcoCash or card to lock the car.",
    body: "",
  },
];

export const DEFAULT_LOCATION_COPY: Record<string, string> = {
  "Harare CBD": "Collect in central Harare for business, shopping, and city stays. Same-day turnaround is often possible.",
  "RG Mugabe International Airport":
    "Free meet-and-greet outside arrivals. Share your flight number — if you are delayed, we hold the car until you land.",
  "Joshua Mqabuko Nkomo International Airport":
    "Free delivery to Bulawayo’s international airport. Ideal if you are heading into the city, Matopos, or the road west.",
  Bulawayo: "City collection for Matabeleland travel, corporate stays, and family visits.",
  "Victoria Falls": "Pick up near the Falls for Botswana, Zambia, and Hwange connections.",
  Mutare: "Eastern Highlands access for Mutare, Nyanga, and Chimanimani highway routes.",
};

export const DEFAULT_CONTENT: { kind: string; title: string; body?: string; href?: string; sortOrder: number }[] = [
  { kind: "nav-header", title: "HOME", href: "/", sortOrder: 0 },
  { kind: "nav-header", title: "VEHICLES", href: "/vehicles", sortOrder: 1 },
  { kind: "nav-header", title: "SERVICES", href: "/services", sortOrder: 2 },
  { kind: "nav-header", title: "LOCATIONS", href: "/locations", sortOrder: 3 },
  { kind: "nav-header", title: "LIST YOUR CAR", href: "/list-your-car", sortOrder: 4 },
  { kind: "nav-header", title: "ABOUT US", href: "/about", sortOrder: 5 },
  { kind: "nav-header", title: "CONTACT", href: "/contact", sortOrder: 6 },
  { kind: "nav-footer-quick", title: "Home", href: "/", sortOrder: 0 },
  { kind: "nav-footer-quick", title: "Vehicles", href: "/vehicles", sortOrder: 1 },
  { kind: "nav-footer-quick", title: "Services", href: "/services", sortOrder: 2 },
  { kind: "nav-footer-quick", title: "Locations", href: "/locations", sortOrder: 3 },
  { kind: "nav-footer-quick", title: "List your car", href: "/list-your-car", sortOrder: 4 },
  { kind: "nav-footer-quick", title: "About Us", href: "/about", sortOrder: 5 },
  { kind: "nav-footer-quick", title: "Contact", href: "/contact", sortOrder: 6 },
  { kind: "nav-footer-service", title: "Account & support", href: "/account", sortOrder: 0 },
  { kind: "nav-footer-service", title: "Owner portal", href: "/owners", sortOrder: 1 },
  { kind: "nav-footer-service", title: "FAQ", href: "/faq", sortOrder: 2 },
  { kind: "nav-footer-service", title: "Terms & Conditions", href: "/terms", sortOrder: 3 },
  { kind: "nav-footer-service", title: "Privacy Policy", href: "/privacy", sortOrder: 4 },
  { kind: "nav-footer-service", title: "Rental Policy", href: "/rental-policy", sortOrder: 5 },
  {
    kind: "highlight",
    title: "Airport Meet & Greet",
    body: "Handover right outside arrivals. Flight delayed? We monitor your flight so the car is ready when you step out.",
    sortOrder: 0,
  },
  {
    kind: "highlight",
    title: "Urban & Highway Comfort",
    body: "Smooth, air-conditioned, low-mileage SUVs and sedans for Harare, Bulawayo, and family highway trips.",
    sortOrder: 1,
  },
  {
    kind: "highlight",
    title: "Multi-Currency Payment",
    body: "Book in USD and pay by card in GBP, USD, ZAR, or AUD. No hidden fees at checkout.",
    sortOrder: 2,
  },
  {
    kind: "highlight",
    title: "24/7 Roadside Cover",
    body: "Fully insured vehicles with round-the-clock support on major routes so family trips stay stress-free.",
    sortOrder: 3,
  },
  { kind: "why", title: "", body: "Airport handover at RG Mugabe and Joshua Mqabuko Nkomo International", sortOrder: 0 },
  { kind: "why", title: "", body: "Sleek mid-SUVs and executive sedans, with a growing 4×4 range", sortOrder: 1 },
  { kind: "why", title: "", body: "Book online in under two minutes — daily, monthly, or long term", sortOrder: 2 },
  { kind: "why", title: "", body: "Card payments in GBP, USD, ZAR, or AUD, plus 24/7 roadside support", sortOrder: 3 },
  {
    kind: "service",
    title: "Airport meet & greet",
    body: "Handover outside arrivals at RG Mugabe (Harare) and Joshua Mqabuko Nkomo (Bulawayo) International Airports. Share your flight number and we wait if you are delayed.",
    sortOrder: 0,
  },
  {
    kind: "service",
    title: "Diaspora self-drive",
    body: "Sleek mid-SUVs and executive sedans for coming home — city, suburban, and highway trips to visit family, without depot runaround.",
    sortOrder: 1,
  },
  {
    kind: "service",
    title: "Corporate & long-term",
    body: "Discounted monthly and long-term contracts for companies, NGOs, and visiting executives who want low-mileage, air-conditioned cars.",
    sortOrder: 2,
  },
  {
    kind: "service",
    title: "Self-drive hire",
    body: "Daily, monthly and long-term rates. Take the keys and go. 4×4 options are expanding — ask us if your route needs extra clearance.",
    sortOrder: 3,
  },
  {
    kind: "service",
    title: "Group & event hire",
    body: "8-seater Vitos and 14-seater Quantums for conferences, staff movement, and family gatherings.",
    sortOrder: 4,
  },
  {
    kind: "service",
    title: "Chauffeur option",
    body: "Need a driver for airport-to-lodge or intercity work? Ask when you book and we will arrange a professional chauffeur.",
    sortOrder: 5,
  },
  {
    kind: "faq",
    title: "Who is Kumusha Drive for?",
    body: "Our core clients are Zimbabweans in the diaspora coming home, and corporate travellers who want a sleek mid-SUV or executive sedan waiting at the airport — not a back-and-forth to a city depot. Vehicle owners can also partner with us to register cars for the fleet.",
    sortOrder: 0,
  },
  {
    kind: "faq",
    title: "Can I register my own car with Kumusha?",
    body: "Yes. Open List your car, create an owner account, and submit the vehicle with a photo and number plate. A Kumusha agent reviews every submission before it appears for renters to book. Track approvals and hire activity from the owner portal.",
    sortOrder: 10,
  },
  {
    kind: "faq",
    title: "Where do you deliver?",
    body: "Free delivery to RG Mugabe International Airport (Harare) and Joshua Mqabuko Nkomo International Airport (Bulawayo). We also collect and drop off in Harare CBD, Bulawayo, Victoria Falls and Mutare. Tell us your flight number and we monitor delays so the car is ready when you land.",
    sortOrder: 1,
  },
  {
    kind: "faq",
    title: "What do I need to hire a car?",
    body: "A valid driver’s licence, a form of ID or passport, and a completed booking. International visitors should carry their licence and passport.",
    sortOrder: 2,
  },
  {
    kind: "faq",
    title: "Which currencies can I pay in?",
    body: "Hire rates are quoted in US dollars. Pay the full amount by EcoCash or card to guarantee the vehicle. You can hold dates without paying, but another customer who pays first will take the car. Card checkout runs through Paynow (Visa/Mastercard).",
    sortOrder: 3,
  },
  {
    kind: "faq",
    title: "Do I need an account to pay?",
    body: "You can reserve without logging in. Payment only goes through once you create an account or log in with the same email used on the booking. That is how we verify who paid, stop fraud, and follow up if there is a problem.",
    sortOrder: 4,
  },
  {
    kind: "faq",
    title: "How do I report a problem after booking?",
    body: "Log in from the header, open Your Account, pick the booking, and send a support ticket. Staff reply on that thread so the issue stays attached to your hire and payment record. Do not pay from a different email — we will not be able to match the account to the booking.",
    sortOrder: 5,
  },
  {
    kind: "faq",
    title: "Is fuel included?",
    body: "Vehicles go out with a recorded fuel level. Return them at the same level or we will charge the difference.",
    sortOrder: 6,
  },
  {
    kind: "faq",
    title: "Can I take the car off-road or to a rural homestead?",
    body: "Our current fleet is built for smooth highway travel, suburban runs, and paved city routes. We are growing our 4×4 range. If you are heading onto heavy dirt roads or deep rural terrain, WhatsApp us first so we can confirm the vehicle is suitable.",
    sortOrder: 7,
  },
  {
    kind: "faq",
    title: "Can I take the car to Zambia or Botswana?",
    body: "Cross-border trips can be arranged with notice. Tell us at booking so we can prepare papers and insurance.",
    sortOrder: 8,
  },
  {
    kind: "faq",
    title: "What is the minimum hire period?",
    body: "Daily hire is one day. Monthly and long-term rates apply automatic discounts for longer trips — popular with corporate and NGO clients.",
    sortOrder: 9,
  },
];
