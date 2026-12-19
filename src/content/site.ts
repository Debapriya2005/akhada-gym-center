/**
 * ============================================================================
 *  SITE CONTENT: the ONLY file you need to edit to re-brand this website.
 * ============================================================================
 *  Every name, number, price, image, colour and SEO line on the site comes
 *  from the `site` object below. Components never hard-code business text.
 *
 *  Quick re-brand checklist for a new gym:
 *    1. brand      → name, tagline, logo text
 *    2. theme      → brand + accent hex (whole site re-colours)
 *    3. contact    → phone, WhatsApp, address, map, socials
 *    4. hours      → opening hours (also feeds Google schema)
 *    5. offer      → headline + end date (banner hides itself after it ends)
 *    6. plans, trainers, classes, transformations, reviews, gallery
 *    7. seo        → title, description, domain
 *
 *  Data marked `DEMO` is placeholder content. Swap it for the client's real
 *  details before the site goes live.
 * ============================================================================
 */

/* ------------------------------------------------------------------ types */

export type IconName =
  | "dumbbell"
  | "flame"
  | "zap"
  | "music"
  | "flower"
  | "user-check"
  | "snowflake"
  | "heart-pulse"
  | "cloud-fog"
  | "lock"
  | "car"
  | "cup-soda"
  | "venus"
  | "shower-head"
  | "biceps"
  | "activity"
  | "target"
  | "trophy"
  | "droplets"
  | "shield-check";

export type Day = "Mon" | "Tue" | "Wed" | "Thu" | "Fri" | "Sat" | "Sun";

export type SchemaDay =
  | "Monday"
  | "Tuesday"
  | "Wednesday"
  | "Thursday"
  | "Friday"
  | "Saturday"
  | "Sunday";

export interface NavLink {
  label: string;
  href: string;
}

export interface HoursRow {
  label: string;
  slots: string[];
  /** Machine-readable version used for Google's LocalBusiness schema. */
  schema: { days: SchemaDay[]; opens: string; closes: string }[];
}

export interface Program {
  title: string;
  description: string;
  icon: IconName;
  image: string;
}

export interface Plan {
  id: string;
  name: string;
  months: number;
  price: number;
  tagline: string;
  features: string[];
  highlight?: boolean;
  badge?: string;
}

export interface ClassSlot {
  time: string;
  className: string;
  trainer: string;
  ladies?: boolean;
}

export interface ClassInfo {
  name: string;
  description: string;
  duration: string;
  intensity: "Low" | "Medium" | "High";
  icon: IconName;
  image: string;
}

export interface Trainer {
  name: string;
  role: string;
  speciality: string;
  certification: string;
  experience: string;
  bio: string;
  image: string;
  instagram: string;
}

export interface Transformation {
  name: string;
  age: number;
  type: "weight-loss" | "muscle-gain";
  fromKg: number;
  toKg: number;
  months: number;
  quote: string;
  image: string;
}

export interface Review {
  name: string;
  text: string;
  rating: number;
  when: string;
}

export interface GalleryImage {
  src: string;
  alt: string;
  tall?: boolean;
}

export interface Faq {
  q: string;
  a: string;
}

/* ------------------------------------------------------------- the content */

export const site = {
  brand: {
    name: "Akhada The Gym",
    shortName: "Akhada",
    /** Rendered as two-tone logo text: first word in white, rest in brand. */
    logoPrimary: "AKHADA",
    logoSecondary: "THE GYM",
    tagline: "Old-school grit. New-age training.",
    city: "Ranchi",
    since: 2024, // inferred: Instagram has a "1st anniversary" highlight
  },

  /**
   * Change these hex values to re-theme the entire site.
   * `brandText` is the text colour used ON brand-coloured buttons; keep it
   * dark for light brand colours (lime, yellow) and white for dark ones.
   */
  theme: {
    brand: "#F4A62A", // saffron gold: the colour of the akhada's sindoor & marigold
    accent: "#E8573A", // clay red: the akhada's red-earth pit
    brandText: "#0B0908",
    /** Text colour used ON accent-coloured buttons and badges. */
    accentText: "#0B0908",
    background: "#0B0908",
    surface: "#171311",
  },

  seo: {
    domain: "https://akhadathegym.in", // DEMO, replace with the live domain
    title: "Akhada The Gym | Gym near Karam Chowk, Doranda, Ranchi",
    description:
      "Akhada The Gym, BN 21 near Karam Chowk Road, Ranchi. Weight training, strength & Power Zone, HIIT, cardio, personal training and nutrition guidance. Rated 5.0★ from 681 Google reviews. Book your free trial.",
    keywords: [
      "Akhada The Gym",
      "gym in Ranchi",
      "gym near Karam Chowk",
      "gym in Doranda",
      "gym in Kumhartoli",
      "affordable gym Ranchi",
      "personal trainer Ranchi",
    ],
    ogImage:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&h=630&q=70",
    priceRange: "₹",
  },

  contact: {
    phoneDisplay: "+91 70040 45547", // from Google Business Profile
    phone: "+917004045547",
    whatsapp: "917004045547", // ASSUMED same as phone, confirm with owner
    email: "", // not public; leave empty to hide it
    addressLines: ["BN 21, near Karam Chowk Road", "Vidya Nagar, Kumhartoli"],
    street: "BN 21, near Karam Chowk Road, Vidya Nagar, Kumhartoli",
    locality: "Ranchi",
    region: "Jharkhand",
    postalCode: "834002",
    country: "IN",
    geo: { lat: 23.3264, lng: 85.3197 }, // approximate
    mapEmbed:
      "https://www.google.com/maps?q=Akhada+The+Gym,+BN+21,+near+Karam+Chowk+Road,+Vidya+Nagar,+Kumhartoli,+Ranchi+834002&output=embed",
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Akhada+The+Gym+BN+21+Karam+Chowk+Road+Ranchi",
    /** Leave a link empty ("") to hide that icon everywhere. */
    socials: {
      instagram: "https://www.instagram.com/akhada.the_gym",
      facebook: "",
      youtube: "",
    },
  },

  rating: {
    value: 5.0,
    valueLabel: "5.0",
    count: 681,
    countLabel: "681",
    source: "Google",
  },

  hours: [
    {
      label: "Mon – Sat",
      slots: ["6:00 AM – 10:30 AM", "4:00 PM – 10:00 PM"],
      schema: [
        {
          days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          opens: "06:00",
          closes: "10:30",
        },
        {
          days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          opens: "16:00",
          closes: "22:00",
        },
      ],
    },
    {
      label: "Sunday",
      slots: ["6:00 AM – 10:00 AM"], // DEMO
      schema: [{ days: ["Sunday"], opens: "06:00", closes: "10:00" }],
    },
  ] satisfies HoursRow[],

  /** Justdial lists Akhada as a men's gym, so this is off. Confirm with the owner. */
  ladiesBatch: {
    enabled: false,
    title: "Ladies' Batch",
    slots: ["9:00 AM – 10:30 AM", "4:00 PM – 5:30 PM"],
    note: "Women-only floor time.",
  },

  nav: [
    { label: "Home", href: "/" },
    { label: "Plans", href: "/plans/" },
    { label: "Classes", href: "/classes/" },
    { label: "Trainers", href: "/trainers/" },
    { label: "Transformations", href: "/transformations/" },
    { label: "Contact", href: "/contact/" },
  ] satisfies NavLink[],

  cta: {
    primary: "Free Trial",
    trialLong: "Claim Free 3-Day Trial",
    viewPlans: "View Plans",
    join: "Join Now",
    call: "Call",
    whatsapp: "WhatsApp",
  },

  hero: {
    eyebrow: "Karam Chowk · Ranchi",
    /** Each entry is one line of the headline. */
    headline: ["Transform", "your body in", "90 days"],
    /** Index of the headline line painted in the brand colour. */
    highlightLine: 2,
    subline:
      "Modern strength equipment, supportive trainers and a spotless, high-energy floor, at a genuinely pocket-friendly price.",
    video: "/media/hero.mp4",
    poster: "/media/hero-poster.jpg",
    /** Fact strip along the bottom of the hero. `status` shows live open/closed from `hours`. */
    facts: [
      { kind: "rating", value: "5.0", label: "681 Google reviews" },
      { kind: "status", value: "", label: "" },
      { kind: "coaches", value: "Expert trainers", label: "Personal training & diet" },
      { kind: "location", value: "Karam Chowk", label: "Kumhartoli, Ranchi" },
    ] as { kind: "rating" | "status" | "coaches" | "location"; value: string; label: string }[],
  },

  offer: {
    enabled: true,
    label: "New Year Offer",
    headline: "25% off annual membership",
    subline: "Lock in 2027 at 2026 prices. Limited slots.",
    /** ISO date with timezone. The banner disappears automatically after this. */
    endsAt: "2027-01-15T23:59:59+05:30",
    cta: "Grab the Offer",
    whatsappText: "Hi Akhada! I want to claim the New Year Offer (25% off annual membership).",
  },

  stats: [
    { value: 681, suffix: "+", label: "Google Reviews" },
    { value: 5, suffix: ".0★", label: "Google Rating" },
    { value: 623, suffix: "+", label: "Justdial Ratings" },
    { value: 10, suffix: ".5 hrs", label: "Open Daily" },
  ],

  marquee: ["STRENGTH", "POWER ZONE", "WEIGHT TRAINING", "HIIT", "CARDIO", "FAT LOSS", "PERSONAL TRAINING", "NUTRITION"],

  programsIntro: {
    eyebrow: "What we train",
    title: "Programs built for results",
    text: "Pick a goal. Our coaches build the plan, track your numbers every 2 weeks and push you when motivation runs out.",
  },

  programs: [
    {
      title: "Weight Training",
      description: "Well-maintained modern machines and free weights for every muscle group, with trainers who correct your form.",
      icon: "dumbbell",
      image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e",
    },
    {
      title: "Strength & Power Zone",
      description: "A dedicated Power Zone with racks, bars and heavy plates for squats, bench and deadlifts.",
      icon: "biceps",
      image: "https://images.unsplash.com/photo-1517963879433-6ad2b056d712",
    },
    {
      title: "HIIT Classes",
      description: "High-intensity interval sessions with ropes, kettlebells and bodyweight circuits that torch calories.",
      icon: "zap",
      image: "https://images.unsplash.com/photo-1599058917765-a780eda07a3e",
    },
    {
      title: "Cardio & Fat Loss",
      description: "Treadmills, bikes and cross-trainers plus a structured fat-loss routine with regular check-ins.",
      icon: "flame",
      image: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f",
    },
    {
      title: "Personal Training",
      description: "1-on-1 coaching with a custom programme, form correction and progress tracking.",
      icon: "user-check",
      image: "https://images.unsplash.com/photo-1593079831268-3381b0db4a77",
    },
    {
      title: "Nutrition Consulting",
      description: "Simple Indian diet plans, veg or non-veg, that fit your goal, routine and budget.",
      icon: "target",
      image: "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2",
    },
  ] satisfies Program[],

  plansIntro: {
    eyebrow: "Membership",
    title: "Simple pricing. No hidden fees.",
    text: "Zero admission charges this month. Pay by UPI, card or cash.",
    ptToggleLabel: "With Personal Trainer",
    ptNote: "+ ₹3,000/month for a dedicated personal trainer",
  },

  personalTrainingPerMonth: 3000,

  plans: [
    {
      id: "monthly",
      name: "Monthly",
      months: 1,
      price: 1499,
      tagline: "Try the Akhada life",
      features: [
        "Full gym floor access",
        "Cardio & strength zones",
        "Locker & changing room",
        "1 body-composition check",
      ],
    },
    {
      id: "quarterly",
      name: "Quarterly",
      months: 3,
      price: 3999,
      tagline: "Most popular start",
      features: [
        "Everything in Monthly",
        "All group classes",
        "Personal diet chart",
        "Monthly progress check",
        "1-week membership freeze",
      ],
    },
    {
      id: "annual",
      name: "Annual",
      months: 12,
      price: 11999,
      tagline: "Serious results, lowest price",
      badge: "BEST VALUE · save ₹6,000",
      highlight: true,
      features: [
        "Everything in Quarterly",
        "Nutrition consultation",
        "4 PT sessions free",
        "Fortnightly progress reports",
        "1-month membership freeze",
        "Free Akhada T-shirt & shaker",
      ],
    },
  ] satisfies Plan[],

  /** Plans page: comparison table. `values` order matches `plans`. */
  planComparison: [
    { feature: "Gym floor access", values: [true, true, true] },
    { feature: "Cardio zone", values: [true, true, true] },
    { feature: "Locker & changing room", values: [true, true, true] },
    { feature: "Group HIIT classes", values: [false, true, true] },
    { feature: "Personal diet chart", values: [false, true, true] },
    { feature: "Body-composition analysis", values: ["1 time", "Monthly", "Fortnightly"] },
    { feature: "Membership freeze", values: [false, "1 week", "1 month"] },
    { feature: "Nutrition consultation", values: [false, false, true] },
    { feature: "Free PT sessions", values: [false, false, "4 sessions"] },
    { feature: "Akhada T-shirt & shaker", values: [false, false, true] },
  ] as { feature: string; values: (boolean | string)[] }[],

  ptAddon: {
    title: "Personal Training Add-on",
    price: 3000,
    unit: "per month",
    points: [
      "Dedicated certified coach for every session",
      "Custom workout + Indian diet plan (veg / non-veg)",
      "Form correction and injury-safe progressions",
      "Weekly check-ins on WhatsApp",
    ],
  },

  faqs: [
    {
      q: "Can I freeze my membership?",
      a: "Yes. Quarterly members can freeze for up to 1 week and Annual members for up to 1 month, for travel, exams or medical reasons. Just inform the front desk 2 days in advance.",
    },
    {
      q: "Is there a couple discount?",
      a: "Yes. Join with your partner and get 10% off both memberships on Quarterly and Annual plans.",
    },
    {
      q: "Do you have a student discount?",
      a: "Students with a valid college ID get ₹200 off every month on Monthly and Quarterly plans.",
    },
    {
      q: "Can I pay by UPI?",
      a: "Yes. We accept UPI (GPay, PhonePe, Paytm), debit/credit cards and cash. EMI is available on the Annual plan with select cards.",
    },
    {
      q: "Is there an admission or registration fee?",
      a: "No admission fee for members who join during an active offer. Otherwise a one-time ₹500 registration applies.",
    },
    {
      q: "I'm a complete beginner. Is that okay?",
      a: "Absolutely. More than half our members started at zero. Your free 3-day trial includes an orientation and a beginner plan from a trainer.",
    },
  ] satisfies Faq[],

  transformationsIntro: {
    eyebrow: "Member results", // DEMO stories: replace with real members (with permission)
    title: "Transformations",
    text: "No shortcuts. Just consistent training, a smart diet and coaches who keep you accountable.",
    filters: { all: "All", "weight-loss": "Weight Loss", "muscle-gain": "Muscle Gain" },
  },

  transformations: [
    {
      name: "Rohit Sahu",
      age: 29,
      type: "weight-loss",
      fromKg: 96,
      toKg: 78,
      months: 5,
      quote: "Lost my belly before my wedding. The diet plan was simple ghar ka khana.",
      image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61",
    },
    {
      name: "Saurabh Mehta",
      age: 22,
      type: "muscle-gain",
      fromKg: 58,
      toKg: 69,
      months: 6,
      quote: "Went from skinny to strong. Bench press went from 30 kg to 80 kg.",
      image: "https://images.unsplash.com/photo-1599058945522-28d584b6f0ff",
    },
    {
      name: "Manish Prasad",
      age: 41,
      type: "weight-loss",
      fromKg: 104,
      toKg: 86,
      months: 7,
      quote: "My sugar levels are normal now. Best decision for my health.",
      image: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1",
    },
    {
      name: "Abhishek Tirkey",
      age: 25,
      type: "muscle-gain",
      fromKg: 64,
      toKg: 74,
      months: 8,
      quote: "Clean bulk with proper protein. Zero supplements forced on me.",
      image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd",
    },
    {
      name: "Karan Verma",
      age: 31,
      type: "weight-loss",
      fromKg: 89,
      toKg: 76,
      months: 4,
      quote: "Early morning batch fits my office routine perfectly.",
      image: "https://images.unsplash.com/photo-1594882645126-14020914d58d",
    },
    {
      name: "Nikhil Oraon",
      age: 24,
      type: "muscle-gain",
      fromKg: 61,
      toKg: 68,
      months: 5,
      quote: "The Power Zone is the best in the area. Deadlift PR every month.",
      image: "https://images.unsplash.com/photo-1620188467120-5042ed1eb5da",
    },
  ] satisfies Transformation[],

  bmi: {
    eyebrow: "Know your numbers",
    title: "BMI Calculator",
    text: "Enter your height and weight to see where you stand. Then let our trainers build a plan around it.",
    cta: "Get a free fitness plan from our trainers",
    // Asian-Indian cut-offs (WHO Asia-Pacific) are stricter than global ones.
    categories: [
      { max: 18.5, label: "Underweight", color: "#38BDF8", advice: "Focus on strength training and a calorie-surplus diet to build lean mass." },
      { max: 23, label: "Healthy", color: "#4ADE80", advice: "Great base. Train for strength, stamina and a better physique." },
      { max: 25, label: "Overweight", color: "#FACC15", advice: "A mix of weights and cardio with a mild calorie deficit works best." },
      { max: 100, label: "Obese", color: "#EF4444", advice: "Start with guided low-impact training and a structured fat-loss diet." },
    ],
  },

  timetableIntro: {
    eyebrow: "Weekly schedule", // DEMO schedule: confirm with the owner
    title: "Class Timetable",
    text: "Coach-led sessions are included in Quarterly and Annual plans.",
    ladiesTag: "Ladies only",
  },

  timetable: {
    Mon: [
      { time: "6:00 AM", className: "Strength & Conditioning", trainer: "Vikram Singh" },
      { time: "7:00 AM", className: "HIIT Burn", trainer: "Rahul Oraon" },
      { time: "9:00 AM", className: "Cardio Blast", trainer: "Aman Mahto" },
      { time: "5:00 PM", className: "Core & Abs", trainer: "Deepak Munda" },
      { time: "7:00 PM", className: "Power Zone Clinic", trainer: "Sunny Kerketta" },
      { time: "8:30 PM", className: "HIIT Burn", trainer: "Rahul Oraon" },
    ],
    Tue: [
      { time: "6:00 AM", className: "HIIT Burn", trainer: "Rahul Oraon" },
      { time: "7:00 AM", className: "Functional Circuit", trainer: "Ravi Tirkey" },
      { time: "5:00 PM", className: "Cardio Blast", trainer: "Aman Mahto" },
      { time: "7:00 PM", className: "Strength & Conditioning", trainer: "Vikram Singh" },
      { time: "8:30 PM", className: "Mobility & Stretch", trainer: "Deepak Munda" },
    ],
    Wed: [
      { time: "6:00 AM", className: "Strength & Conditioning", trainer: "Vikram Singh" },
      { time: "7:00 AM", className: "HIIT Burn", trainer: "Rahul Oraon" },
      { time: "9:00 AM", className: "Cardio Blast", trainer: "Aman Mahto" },
      { time: "5:00 PM", className: "Core & Abs", trainer: "Deepak Munda" },
      { time: "7:00 PM", className: "Power Zone Clinic", trainer: "Sunny Kerketta" },
      { time: "8:30 PM", className: "HIIT Burn", trainer: "Rahul Oraon" },
    ],
    Thu: [
      { time: "6:00 AM", className: "HIIT Burn", trainer: "Rahul Oraon" },
      { time: "7:00 AM", className: "Functional Circuit", trainer: "Ravi Tirkey" },
      { time: "5:00 PM", className: "Cardio Blast", trainer: "Aman Mahto" },
      { time: "7:00 PM", className: "Strength & Conditioning", trainer: "Vikram Singh" },
      { time: "8:30 PM", className: "Mobility & Stretch", trainer: "Deepak Munda" },
    ],
    Fri: [
      { time: "6:00 AM", className: "Strength & Conditioning", trainer: "Vikram Singh" },
      { time: "7:00 AM", className: "HIIT Burn", trainer: "Rahul Oraon" },
      { time: "9:00 AM", className: "Cardio Blast", trainer: "Aman Mahto" },
      { time: "5:00 PM", className: "Core & Abs", trainer: "Deepak Munda" },
      { time: "7:00 PM", className: "Power Zone Clinic", trainer: "Sunny Kerketta" },
      { time: "8:30 PM", className: "Functional Circuit", trainer: "Ravi Tirkey" },
    ],
    Sat: [
      { time: "6:30 AM", className: "Saturday Smash (Team HIIT)", trainer: "Rahul Oraon" },
      { time: "8:00 AM", className: "Mobility & Stretch", trainer: "Deepak Munda" },
      { time: "5:00 PM", className: "Inter-Gym Deadlift Prep", trainer: "Sunny Kerketta" },
      { time: "7:00 PM", className: "Strength & Conditioning", trainer: "Vikram Singh" },
    ],
    Sun: [
      { time: "6:30 AM", className: "Open Gym + Mobility", trainer: "Deepak Munda" },
      { time: "8:00 AM", className: "Cardio Blast", trainer: "Aman Mahto" },
    ],
  } as Record<Day, ClassSlot[]>,

  classesIntro: {
    eyebrow: "Coach-led sessions",
    title: "Train together. Go further.",
    text: "Structured sessions for every level, from first-timers to seasoned lifters.",
  },

  classes: [
    {
      name: "Strength & Conditioning",
      description: "Compound lifts, accessory work and conditioning finishers to build a strong, athletic body.",
      duration: "60 min",
      intensity: "High",
      icon: "dumbbell",
      image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438",
    },
    {
      name: "Power Zone Clinic",
      description: "Technique-first coaching on squat, bench and deadlift in the Power Zone. Hit new PRs safely.",
      duration: "75 min",
      intensity: "High",
      icon: "trophy",
      image: "https://images.unsplash.com/photo-1574680096145-d05b474e2155",
    },
    {
      name: "HIIT Burn",
      description: "Interval training that spikes your heart rate and keeps burning calories for hours after.",
      duration: "45 min",
      intensity: "High",
      icon: "flame",
      image: "https://images.unsplash.com/photo-1598971639058-fab3c3109a00",
    },
    {
      name: "Cardio Blast",
      description: "Treadmill, bike and rower intervals for stamina, heart health and steady fat loss.",
      duration: "40 min",
      intensity: "Medium",
      icon: "heart-pulse",
      image: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f",
    },
    {
      name: "Functional Circuit",
      description: "Battle ropes, kettlebells and sled work for real-world strength and stamina.",
      duration: "50 min",
      intensity: "High",
      icon: "zap",
      image: "https://images.unsplash.com/photo-1599058917765-a780eda07a3e",
    },
    {
      name: "Mobility & Stretch",
      description: "Joint mobility and stretching to recover faster, lift better and stay injury-free.",
      duration: "40 min",
      intensity: "Low",
      icon: "activity",
      image: "https://images.unsplash.com/photo-1549060279-7e168fcee0c2",
    },
  ] satisfies ClassInfo[],

  trainersIntro: {
    eyebrow: "Meet the coaches", // DEMO names & photos: replace with the real team
    title: "Supportive. Knowledgeable. Invested in you.",
    text: "Helpful, expert trainers are the #1 thing members mention in their Google reviews.",
  },

  trainers: [
    {
      name: "Vikram Singh",
      role: "Head Coach",
      speciality: "Strength & Conditioning",
      certification: "K11 Certified Fitness Trainer",
      experience: "8 years",
      bio: "State-level powerlifter who runs the floor and builds every member's first programme. Known for correcting form on every single set.",
      image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc",
      instagram: "https://www.instagram.com/akhada.the_gym",
    },
    {
      name: "Sunny Kerketta",
      role: "Power Zone Coach",
      speciality: "Powerlifting",
      certification: "IPF Level 1 Coach",
      experience: "6 years",
      bio: "Leads the Power Zone and preps members for inter-gym deadlift meets. Technique first, heavy weights second.",
      image: "https://images.unsplash.com/photo-1532029837206-abbe2b7620e3",
      instagram: "https://www.instagram.com/akhada.the_gym",
    },
    {
      name: "Rahul Oraon",
      role: "HIIT Coach",
      speciality: "HIIT & Functional Training",
      certification: "ACE Group Fitness Instructor",
      experience: "5 years",
      bio: "Former district footballer whose HIIT sessions are tough, scalable and never boring.",
      image: "https://images.unsplash.com/photo-1611672585731-fa10603fb9e0",
      instagram: "https://www.instagram.com/akhada.the_gym",
    },
    {
      name: "Aman Mahto",
      role: "Nutrition Coach",
      speciality: "Fat Loss & Nutrition",
      certification: "INFS Diploma in Nutrition",
      experience: "6 years",
      bio: "Builds simple Indian diet plans, veg or non-veg, that members can actually follow on a student or office budget.",
      image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e",
      instagram: "https://www.instagram.com/akhada.the_gym",
    },
    {
      name: "Deepak Munda",
      role: "Personal Trainer",
      speciality: "Body Recomposition",
      certification: "ACE Certified Personal Trainer",
      experience: "5 years",
      bio: "Works 1-on-1 with busy professionals and beginners, focusing on posture, core strength and injury-safe progress.",
      image: "https://images.unsplash.com/photo-1507398941214-572c25f4b1dc",
      instagram: "https://www.instagram.com/akhada.the_gym",
    },
    {
      name: "Ravi Tirkey",
      role: "Floor Trainer",
      speciality: "Conditioning & Cardio",
      certification: "K11 Certified Fitness Trainer",
      experience: "4 years",
      bio: "Always on the floor to spot, guide and motivate. Runs the functional circuits and evening cardio blocks.",
      image: "https://images.unsplash.com/photo-1593079831268-3381b0db4a77",
      instagram: "https://www.instagram.com/akhada.the_gym",
    },
  ] satisfies Trainer[],

  facilitiesIntro: {
    eyebrow: "Inside Akhada",
    title: "Everything you need under one roof",
  },

  facilities: [
    { title: "Modern Equipment", text: "Well-maintained machines for every muscle group", icon: "dumbbell" },
    { title: "Power Zone", text: "Racks, bars and heavy plates for serious lifting", icon: "trophy" },
    { title: "Cardio Zone", text: "Treadmills, bikes and cross-trainers", icon: "heart-pulse" },
    { title: "HIIT Area", text: "Ropes, kettlebells and open floor space", icon: "flame" },
    { title: "Personal Training", text: "1-on-1 coaching with custom plans", icon: "user-check" },
    { title: "Nutrition Consulting", text: "Diet plans for your goal and budget", icon: "target" },
    { title: "Neat & Clean", text: "Spotless floor and good hygiene, as members say", icon: "droplets" },
    { title: "CCTV-Secured Parking", text: "Safe parking while you train", icon: "car" },
  ] satisfies { title: string; text: string; icon: IconName }[],

  reviewsIntro: {
    eyebrow: "Member love",
    title: "What our members say",
    sourceLabel: "Google",
    /** Paraphrased from Google's review summary for the gym. */
    summary:
      "Members consistently praise the modern, well-maintained equipment, affordable prices, the clean and friendly environment, and knowledgeable, supportive trainers.",
    /** Top review topics on Google. */
    tags: ["Modern equipment", "Neat & clean", "Budget-friendly", "Supportive trainers", "Spacious gym"],
    moreLabel: "Read all reviews on Google",
    moreLink: "https://www.google.com/maps/search/?api=1&query=Akhada+The+Gym+BN+21+Karam+Chowk+Road+Ranchi",
  },

  /** Real Google review excerpts (as published; [ ] marks a spelling fix). */
  reviews: [
    {
      name: "Google reviewer",
      rating: 5,
      when: "Google review",
      text: "The gym is neat and clean, and the workout place is the best. The owner is brotherly/friendly…",
    },
    {
      name: "Google reviewer",
      rating: 5,
      when: "Google review",
      text: "Nice experience, best equipments and finally pocket friendly 😃.",
    },
    {
      name: "Ayush Raj",
      rating: 5,
      when: "1 year ago",
      text: "…and great environment. Good service with friendly staff and super clean and comfortable gym.",
    },
    {
      name: "Google reviewer",
      rating: 5,
      when: "Google review",
      text: "Best [interior] and friendly behaviour and with good hygiene and machine[s].",
    },
  ] satisfies Review[],

  galleryIntro: {
    eyebrow: "The floor",
    title: "Gallery",
  },

  gallery: [
    { src: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48", alt: "Rows of dumbbells on the gym floor", tall: true },
    { src: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438", alt: "Member lifting a loaded barbell" },
    { src: "https://images.unsplash.com/photo-1599058917765-a780eda07a3e", alt: "Battle rope training" },
    { src: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f", alt: "Cardio and machine zone", tall: true },
    { src: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e", alt: "Member curling a loaded barbell" },
    { src: "https://images.unsplash.com/photo-1590487988256-9ed24133863e", alt: "Squat racks and plate storage" },
    { src: "https://images.unsplash.com/photo-1549060279-7e168fcee0c2", alt: "Close-up of a barbell deadlift grip", tall: true },
    { src: "https://images.unsplash.com/photo-1576678927484-cc907957088c", alt: "Dumbbell rack in warm light" },
    { src: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61", alt: "Picking dumbbells from the rack" },
    { src: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f", alt: "Spacious strength training area", tall: true },
  ] satisfies GalleryImage[],

  finalCta: {
    eyebrow: "No commitment. No payment.",
    title: "YOUR FIRST 3 DAYS ARE ON US",
    text: "Train with a coach, try any class and see the Akhada difference for yourself. Fill this in and we'll confirm your slot on WhatsApp within an hour.",
    image: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5",
  },

  trialForm: {
    nameLabel: "Your name",
    namePlaceholder: "e.g. Rohit Kumar",
    phoneLabel: "Phone number",
    phonePlaceholder: "10-digit mobile number",
    goalLabel: "Your goal",
    goals: ["Weight loss", "Muscle building", "Strength / Powerlifting", "General fitness", "HIIT / Conditioning", "Personal training"],
    timeLabel: "Preferred time",
    times: ["Early morning (6 – 8 AM)", "Morning (8 – 10:30 AM)", "Evening (4 – 7 PM)", "Night (7 – 10 PM)"],
    submit: "Book My Free Trial on WhatsApp",
    privacy: "We'll only use your number to confirm your trial. No spam.",
    errorName: "Please enter your name.",
    errorPhone: "Please enter a valid 10-digit mobile number.",
    whatsappHeader: "Hi Akhada! I'd like to book my FREE 3-day trial.",
  },

  contactIntro: {
    eyebrow: "Visit us",
    title: "Find Akhada",
    text: "Drop by for a tour any time during gym hours. No appointment needed.",
  },

  pages: {
    plans: {
      title: "Membership Plans",
      eyebrow: "Pricing",
      text: "Compare every plan side by side. Add a personal trainer any time.",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48",
      seoTitle: "Membership Plans & Fees | Akhada The Gym, Ranchi",
      seoDescription: "Gym fees at Akhada The Gym, Doranda, Ranchi: Monthly ₹1,499, Quarterly ₹3,999, Annual ₹11,999. Personal training add-on, FAQs and offers.",
      tableTitle: "Compare plans",
      faqTitle: "Frequently asked questions",
    },
    classes: {
      title: "Classes & Timetable",
      eyebrow: "Group training",
      text: "HIIT, strength, Power Zone and cardio sessions all week.",
      image: "https://images.unsplash.com/photo-1599058917765-a780eda07a3e",
      seoTitle: "Class Timetable | HIIT, Strength & Power Zone | Akhada The Gym, Ranchi",
      seoDescription: "Weekly timetable for HIIT, strength & conditioning, Power Zone, cardio and mobility sessions at Akhada The Gym, near Karam Chowk Road, Ranchi.",
    },
    trainers: {
      title: "Our Trainers",
      eyebrow: "Coaching team",
      text: "Certified coaches who know your name, your numbers and your goals.",
      image: "https://images.unsplash.com/photo-1574680096145-d05b474e2155",
      seoTitle: "Certified Personal Trainers in Ranchi | Akhada The Gym",
      seoDescription: "Meet the trainers at Akhada The Gym, near Karam Chowk Road, Ranchi: strength, Power Zone, HIIT, fat-loss, nutrition and personal training coaches.",
    },
    transformations: {
      title: "Transformations",
      eyebrow: "Success stories",
      text: "Hundreds of members, thousands of kilos. Here are a few of their stories.",
      image: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1",
      seoTitle: "Member Transformations | Weight Loss & Muscle Gain | Akhada The Gym",
      seoDescription: "Real weight-loss and muscle-gain transformations from members of Akhada The Gym, Doranda, Ranchi.",
    },
    contact: {
      title: "Contact & Free Trial",
      eyebrow: "Get started",
      text: "Book your free 3-day trial or drop by for a tour.",
      image: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f",
      seoTitle: "Contact & Free Trial | Akhada The Gym, Doranda, Ranchi",
      seoDescription: "Visit Akhada The Gym at Karam Chowk, Vidya Nagar, Doranda, Ranchi 834002. Call, WhatsApp or book a free 3-day trial online.",
    },
    notFound: {
      code: "404",
      title: "REST DAY?",
      text: "This page skipped leg day and never showed up. Let's get you back to training.",
      cta: "Back to Home",
    },
  },

  footer: {
    about:
      "Akhada The Gym near Karam Chowk Road, Ranchi: modern strength equipment, a dedicated Power Zone, HIIT, cardio, personal training and nutrition guidance in a clean, friendly gym rated 5.0★ on Google.",
    quickLinksTitle: "Explore",
    contactTitle: "Contact",
    hoursTitle: "Timings",
    copyright: "All rights reserved.",
    credit: "Demo website designed by AN Web Agency",
  },

  /** Floating WhatsApp button default message. */
  whatsappDefault: "Hi Akhada! I'd like to know more about memberships.",

  /**
   * Small interface copy and pre-filled WhatsApp messages.
   * Functions build messages from live values (plan, BMI...).
   */
  ui: {
    joinMessage: (what: string) => `Hi Akhada! I want to join the ${what}. Please share the next steps.`,
    bmiMessage: (bmi: string, category: string, h: number, w: number) =>
      `Hi Akhada! My BMI is ${bmi} (${category}). Height ${h} cm, weight ${w} kg. I'd like a free fitness plan from your trainers.`,
    bmiMessageEmpty: "Hi Akhada! I'd like a free fitness plan from your trainers.",
    bmiCardTitle: "Calculate your BMI",
    openNow: "Open now",
    closedNow: "Closed now",
    closesAt: (t: string) => `Closes ${t}`,
    opensAt: (t: string) => `Opens ${t}`,
    opensTomorrow: (t: string) => `Opens tomorrow ${t}`,
    hoursToday: "Today's hours",
    getDirectionsShort: "Directions",
    scrollDown: "Scroll down",
    height: "Height",
    weight: "Weight",
    yourBmi: "Your BMI",
    ptFeature: "Dedicated personal trainer",
    perMonth: (price: string) => `That's just ${price}/month`,
    month: "month",
    months: "months",
    before: "Before",
    after: "After",
    inMonths: (n: number) => `in ${n} months`,
    seeAllStories: "See all stories",
    prevStory: "Previous story",
    nextStory: "Next story",
    allTrainers: "Meet all trainers",
    experience: "Experience",
    certified: "Certified",
    followOnInstagram: "Follow on Instagram",
    ratingsOn: "ratings on",
    openImage: "Open image",
    close: "Close",
    previous: "Previous",
    next: "Next",
    trialSent: "WhatsApp is opening with your details. Just hit send and we'll confirm your slot!",
    trialPerks: ["Free trainer orientation", "Body-composition check", "Try any group class", "Custom beginner plan"],
    mapTitle: "Map",
    address: "Address",
    getDirections: "Get directions",
    callUs: "Call us",
    callNow: "Call now",
    whatsappReply: "Quick replies on fees, timings and offers.",
    chatNow: "Chat now",
    follow: "Follow",
    feature: "Feature",
    included: "Included",
    notIncluded: "Not included",
    addPT: "Add a Personal Trainer",
    faqEyebrow: "Got questions?",
    faqHelp: "Can't find your answer? Message us on WhatsApp and we'll reply within minutes during gym hours.",
    askOnWhatsapp: "Ask on WhatsApp",
    intensity: "intensity",
    classesWord: "classes",
    dayNames: {
      Mon: "Monday",
      Tue: "Tuesday",
      Wed: "Wednesday",
      Thu: "Thursday",
      Fri: "Friday",
      Sat: "Saturday",
      Sun: "Sunday",
    } satisfies Record<Day, string>,
  },
};

export type Site = typeof site;
