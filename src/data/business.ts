/**
 * Single source of truth for public-facing business information.
 *
 * Verified against public listings (see HANDOFF.md for sources and the small
 * list of details still awaiting owner confirmation). Do not add unverified
 * claims, prices, ratings, testimonials or delivery guarantees here.
 */
export const business = {
  name: "Al-Baraq Travels",
  legalName: "Al-Baraq Travels and Tours Ltd",
  siteUrl: "https://albaraqtravels.com.ng/",
  location: "Ikeja, Lagos",
  address: "Adegbola Street, Anifowoshe, Ikeja, Lagos",
  phoneDisplay: "0802 402 9843",
  phoneHref: "tel:+2348024029843",
  secondaryPhoneDisplay: "0909 318 8119",
  secondaryPhoneHref: "tel:+2349093188119",
  email: "info@albaraqtravels.com.ng",

  nav: [
    ["Services", "#services"],
    ["About", "#about"],
    ["Destinations", "#destinations"],
    ["FAQ", "#faq"],
    ["Contact", "#contact"],
  ] as const,

  hero: {
    headline: "Flights, visas and stays, arranged with care.",
    supporting:
      "From Ikeja, we help individuals, families, groups and organisations arrange air travel, accommodation, transfers and holidays, and prepare visa applications.",
    primaryCta: "Start an enquiry",
    phoneCta: "Call 0802 402 9843",
    proof: [
      "South African Tourism SA Specialist consultant",
      "Bookings handled on Sabre, Amadeus and Galileo",
    ],
    image: "/images/hero-wing.jpg",
    imageAlt: "Aircraft wing catching golden sunlight above a sea of clouds",
    imageCredit: "Photo via Pexels",
    imageCreditUrl:
      "https://www.pexels.com/photo/a-shot-of-a-plane-wing-in-the-sky-over-clouds-10126138/",
  },

  servicesIntro: {
    heading: "One desk for the whole journey.",
    body: "We work with individuals, groups and corporate clients. Tell us what you need and we will coordinate the parts of your trip together — from the ticket to the transfer.",
  },

  services: [
    {
      title: "Flight reservations & ticketing",
      detail: "Domestic and international routes, fares, bookings and ticket changes.",
      icon: "plane",
    },
    {
      title: "Visa assistance",
      detail: "Guidance on requirements, application forms and document preparation.",
      icon: "file",
    },
    {
      title: "Study abroad travel",
      detail: "Travel and visa planning for students preparing to study overseas.",
      icon: "school",
    },
    {
      title: "Hotels & accommodation",
      detail: "Places to stay matched to your trip, location and budget.",
      icon: "hotel",
    },
    {
      title: "Airport transfers",
      detail: "Pick-ups, drop-offs and onward ground transport arrangements.",
      icon: "car",
    },
    {
      title: "Leisure & group travel",
      detail: "Coordinated travel for families, friends and organised groups.",
      icon: "users",
    },
    {
      title: "Holiday & cruise packages",
      detail: "Outbound holiday and cruise ideas, priced on request.",
      icon: "sun",
    },
    {
      title: "Corporate travel",
      detail: "Travel arrangements for teams, meetings and business trips.",
      icon: "briefcase",
    },
  ] as const,

  about: {
    heading: "A full-service travel company in Ikeja.",
    paragraphs: [
      "Al-Baraq Travels and Tours Ltd provides travel solutions to individuals, groups and corporate clients. Our focus is practical: competitive arrangements, reliable coordination and a direct line to the people handling your trip.",
      "Consultant Yusuf Sakariyau Ayofe is a South African Tourism SA Specialist with a diploma in Airline Ticketing & Reservation and experience with Sabre, Amadeus and Galileo.",
    ],
    credentials: [
      ["Certified consultant", "South African Tourism SA Specialist"],
      ["Reservation systems", "Sabre, Amadeus and Galileo"],
      ["Office", "Adegbola Street, Anifowoshe, Ikeja"],
      ["Direct contact", "Call 0802 402 9843 or email info@albaraqtravels.com.ng"],
    ] as const,
  },

  destinations: {
    heading: "Ideas for your next trip.",
    note: "Pictured for illustration. Routes, stays, fares and visa requirements are confirmed on enquiry.",
    items: [
      {
        name: "Dubai",
        line: "City breaks, family visits and business travel.",
        image: "/images/dubai.jpg",
        alt: "Aerial view of the Dubai skyline and waterfront at dusk",
        credit: "Photo via Pexels",
        creditUrl:
          "https://www.pexels.com/photo/stunning-aerial-view-of-dubai-skyline-and-waterfront-28839741/",
      },
      {
        name: "London",
        line: "Study, leisure and family travel.",
        image: "/images/london.jpg",
        alt: "Big Ben and the Palace of Westminster beside the River Thames",
        credit: "Photo via Pexels",
        creditUrl:
          "https://www.pexels.com/photo/view-of-the-big-ben-and-the-palace-of-westminster-from-the-westminster-bridge-at-sunset-23773799/",
      },
    ],
  },

  process: {
    heading: "From first message to departure.",
    steps: [
      ["Tell us your plans", "Share your destination, dates, number of travellers and the services you need."],
      ["Review the options", "We discuss routes, fares, stays, documents and costs before you commit."],
      ["Confirm the details", "Once everything is agreed, we proceed with the booking and arrangements."],
    ] as const,
    note: "Airline fares, hotel availability and visa decisions are set by airlines, providers and embassies. No approval, fare or availability is guaranteed.",
  },

  faq: {
    heading: "Questions before you enquire",
    items: [
      [
        "What travel services do you provide?",
        "Airline reservations and ticketing, hotel bookings, airport transfers, leisure and group travel, outbound holiday and cruise packages, visa assistance, study-abroad travel planning and corporate travel arrangements.",
      ],
      [
        "Can Al-Baraq guarantee a visa approval?",
        "No. Visa decisions are made by the relevant embassy or consulate. We help with guidance and document preparation, and explain what is required before you apply.",
      ],
      [
        "How do I get a price or quote?",
        "Call 0802 402 9843, email info@albaraqtravels.com.ng, or use the enquiry form below. Include your destination, travel dates and number of travellers so we can check current options — fares and availability change.",
      ],
      [
        "Where is the office?",
        "We are on Adegbola Street in Anifowoshe, Ikeja, Lagos. Please call ahead on 0802 402 9843 to confirm the office and speak with a consultant before visiting.",
      ],
      [
        "Do you handle corporate and group travel?",
        "Yes. We provide travel solutions for individuals, groups and corporate clients. Send us your itinerary and we will discuss what we can arrange.",
      ],
      [
        "What happens when I submit the enquiry form?",
        "It opens your email app with your details already addressed to info@albaraqtravels.com.ng. Nothing is sent until you press Send there. You can also call 0802 402 9843 or 0909 318 8119 directly.",
      ],
    ] as const,
  },

  contact: {
    heading: "Tell us where you're headed.",
    body: "Call, email or put your trip details into the form and we will take it from there.",
    formHeading: "Send a travel enquiry",
    formNote:
      "This opens your email app with your details addressed to info@albaraqtravels.com.ng. Nothing is sent until you send it there.",
    submit: "Open my email app",
    opened:
      "Your email app should open with the enquiry ready. If it does not, email info@albaraqtravels.com.ng directly or call 0802 402 9843.",
    labels: {
      name: "Full name",
      email: "Email address",
      phone: "Phone number (optional)",
      service: "What do you need help with?",
      message: "Destination, dates and travellers",
    },
    placeholders: {
      name: "Your name",
      email: "you@example.com",
      phone: "0800 000 0000",
      message: "Where are you going, when, and how many people are travelling?",
    },
  },
} as const;

export type Service = (typeof business.services)[number];
