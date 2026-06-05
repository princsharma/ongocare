export const SCHEDULE_FORM_URL =
  "https://ongocare.videovisitmd.com/f/vshop-schedule?straitTo=schedule";

export const NAV_LINKS = [
  { label: "Services", href: "/services" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "Why us", href: "/#why-us" },
  { label: "Resources", href: "/#resources" },
  { label: "FAQ", href: "/#faq" },
] as const;

export const SERVICES = [
  {
    title: "Weight Loss",
    description:
      "GLP-1 medications like semaglutide and tirzepatide, prescribed online and delivered to your door.",
    price: "Starting at $X/mo",
    cta: "Get started",
    href: "/services#weight-loss",
    slug: "weight-loss",
    icon: "Scale",
    accent: "from-emerald-500/15 to-teal-500/5",
  },
  {
    title: "Longevity",
    description:
      "NAD+, Rapamycin, Sermorelin, Methylene Blue, and more — science-backed therapies to slow aging and extend healthspan.",
    price: "Starting at $X/mo",
    cta: "Get started",
    href: "/services#longevity",
    slug: "longevity",
    icon: "Sparkles",
    accent: "from-violet-500/15 to-purple-500/5",
  },
  {
    title: "Sexual Health — Men",
    description:
      "Erectile dysfunction treatment, testosterone replacement therapy (TRT), and hormone optimization for men.",
    price: "Starting at $X/mo",
    cta: "Get started",
    href: "/services#sexual-health-men",
    slug: "sexual-health-men",
    icon: "Heart",
    accent: "from-blue-500/15 to-brand-primary/5",
  },
  {
    title: "Sexual Health — Women",
    description:
      "PCOS treatment, perimenopause support, and sexual wellness solutions for women.",
    price: "Starting at $X/mo",
    cta: "Get started",
    href: "/services#sexual-health-women",
    slug: "sexual-health-women",
    icon: "HeartHandshake",
    accent: "from-rose-500/15 to-pink-500/5",
  },
  {
    title: "Lab Testing",
    description:
      "Comprehensive panels including DUTCH hormone testing, gut biome, weight loss labs, and longevity markers.",
    price: "Starting at $X",
    cta: "Order now",
    href: "/services#lab-testing",
    slug: "lab-testing",
    icon: "FlaskConical",
    accent: "from-cyan-500/15 to-sky-500/5",
  },
  {
    title: "IV Therapy",
    description:
      "In-clinic IV drip therapy available in select cities — hydration, energy, immunity, and recovery formulas.",
    price: "Select cities",
    cta: "Book now",
    href: "/services#iv-therapy",
    slug: "iv-therapy",
    icon: "Droplets",
    accent: "from-sky-500/15 to-blue-500/5",
  },
  {
    title: "Skin & Hair Care",
    description:
      "Tretinoin skin cream, hair loss 4-in-1 treatment, and more — prescribed online by licensed providers.",
    price: "Starting at $X/mo",
    cta: "Get started",
    href: "/services#skin-hair",
    slug: "skin-hair",
    icon: "Sparkle",
    accent: "from-amber-500/15 to-orange-500/5",
  },
  {
    title: "ESA Letter",
    description:
      "Legitimate emotional support animal letters issued by licensed mental health professionals — fast and fully online.",
    price: "Starting at $X",
    cta: "Get my letter",
    href: "/services#esa-letter",
    slug: "esa-letter",
    icon: "FileCheck",
    accent: "from-brand-primary/15 to-brand-accent/5",
  },
] as const;

export const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Book a free consult",
    description:
      "Tell us about your health goals. It takes less than 5 minutes and there's no obligation.",
  },
  {
    step: "02",
    title: "Meet your provider",
    description:
      "A licensed provider reviews your intake and recommends the right treatment plan for you.",
  },
  {
    step: "03",
    title: "Get your prescription",
    description:
      "Your prescription is sent directly to a pharmacy and shipped to your door, or available for pickup.",
  },
  {
    step: "04",
    title: "Stay supported",
    description:
      "Ongoing check-ins, dose adjustments, and unlimited provider messaging — all through your Ongo Care account.",
  },
] as const;

export const WHY_US = [
  {
    title: "Licensed providers in all 50 states",
    description:
      "Board-certified doctors and nurse practitioners available wherever you are.",
    icon: "BadgeCheck",
  },
  {
    title: "No insurance required",
    description:
      "Transparent pricing with no surprise bills, no prior authorizations, and no referrals needed.",
    icon: "Wallet",
  },
  {
    title: "Fast turnaround",
    description:
      "Most patients receive a provider response within 24 hours. Many treatments ship within 2–3 days.",
    icon: "Zap",
  },
  {
    title: "Treatments that work",
    description:
      "Every protocol is evidence-based, FDA-reviewed, and tailored to your individual health profile.",
    icon: "Microscope",
  },
  {
    title: "100% online",
    description:
      "No waiting rooms, no commutes, no uncomfortable in-person visits unless you want them.",
    icon: "Monitor",
  },
  {
    title: "Ongoing care, not one-and-done",
    description:
      "Your provider monitors your progress and adjusts your treatment as you go.",
    icon: "MessageCircle",
  },
] as const;

export const FEATURED_SERVICES = [
  {
    title: "GLP-1 Weight Loss",
    description:
      "Semaglutide and tirzepatide — the same medications behind Ozempic, Wegovy, and Zepbound — prescribed online with full provider support.",
    stat: "Patients lose an average of 15% of body weight at 24 weeks.",
    href: "/services#weight-loss",
    tag: "Most popular",
  },
  {
    title: "NAD+ Therapy",
    description:
      "Restore cellular energy, improve mental clarity, and support healthy aging with NAD+ injections or nasal spray — no IV required.",
    stat: null,
    href: "/services#longevity",
    tag: null,
  },
  {
    title: "Testosterone Replacement Therapy",
    description:
      "Clinically supervised TRT for men experiencing low energy, low libido, or declining performance. Full hormone panel included.",
    stat: null,
    href: "/services#sexual-health-men",
    tag: null,
  },
  {
    title: "ESA Letter",
    description:
      "Get a legitimate ESA letter from a licensed mental health professional — accepted by landlords and housing providers nationwide.",
    stat: null,
    href: "/services#esa-letter",
    tag: null,
  },
] as const;

export const STATS = [
  { value: 50000, suffix: "+", label: "patients served" },
  { value: 50, suffix: "", label: "states covered" },
  { value: 15, suffix: "+", label: "treatment categories" },
  { value: 24, suffix: " hrs", label: "avg provider response" },
  { value: 4.8, suffix: "/5", label: "patient rating", decimals: 1 },
] as const;

export const TESTIMONIALS = [
  {
    quote:
      "I lost 27 pounds in 5 months on semaglutide. My provider checked in every two weeks and adjusted my dose as I progressed. I've never felt this supported by a doctor.",
    name: "Rachel S.",
    detail: "lost 27 lbs on GLP-1 program",
  },
  {
    quote:
      "I was skeptical about online telehealth but Ongo Care completely changed my mind. My TRT prescription arrived in 3 days and my energy levels are better than they've been in 10 years.",
    name: "James P.",
    detail: "TRT patient",
  },
  {
    quote:
      "Getting my ESA letter was painless. I filled out the form, had a quick consult, and had my letter the same day. My landlord accepted it without any issues.",
    name: "Maria L.",
    detail: "ESA letter patient",
  },
  {
    quote:
      "The NAD+ injections have been a game-changer for my focus and energy. My provider explained everything clearly and I was set up within 48 hours.",
    name: "Kevin W.",
    detail: "NAD+ longevity patient",
  },
] as const;

export const STATES = [
  "Arizona", "Arkansas", "California", "Colorado", "Connecticut", "Delaware",
  "Florida", "Georgia", "Hawaii", "Illinois", "Iowa", "Kentucky", "Louisiana",
  "Maine", "Maryland", "Massachusetts", "Michigan", "Minnesota", "Mississippi",
  "Missouri", "Montana", "Nevada", "New Hampshire", "New Jersey", "New Mexico",
  "New York", "North Carolina", "Ohio", "Oklahoma", "Oregon", "Pennsylvania",
  "Rhode Island", "South Dakota", "Tennessee", "Texas", "Utah", "Virginia",
  "Washington", "Wisconsin",
] as const;

export const RESOURCES = [
  {
    title: "Weight Loss 101",
    description:
      "Everything you need to know about GLP-1 medications, how they work, and what to expect.",
    href: "#",
  },
  {
    title: "Longevity 101",
    description:
      "A plain-English guide to NAD+, Rapamycin, and the science of healthy aging.",
    href: "#",
  },
  {
    title: "Health Blog",
    description:
      "Provider-written articles on treatments, wellness, and what the latest research actually means for you.",
    href: "#",
  },
] as const;

export const FAQ_ITEMS = [
  {
    q: "Do I need insurance to use Ongo Care?",
    a: "No. All Ongo Care services are offered on a direct-pay basis. Pricing is transparent and listed upfront — no surprise charges.",
  },
  {
    q: "How fast will I get my medication?",
    a: "Most patients receive a provider decision within 24 hours. Once approved, your prescription is sent to a pharmacy and typically ships within 2–3 business days.",
  },
  {
    q: "Are your providers licensed?",
    a: "Yes. All Ongo Care providers are licensed in the states where they practice and credentialed through our network. You'll always know who is reviewing your case.",
  },
  {
    q: "What if my treatment isn't working?",
    a: "Your provider monitors your progress and can adjust your treatment plan at any time. If something isn't working, message your care team directly through your account.",
  },
  {
    q: "Is my information private?",
    a: "Yes. Ongo Care is HIPAA-compliant. Your health information is never sold or shared with third parties.",
  },
  {
    q: "What states do you serve?",
    a: "We currently serve patients in 40+ U.S. states. You'll see which services are available in your state during the intake process.",
  },
] as const;

export const FOOTER_LINKS = {
  services: [
    { label: "Weight Loss", href: "/services#weight-loss" },
    { label: "Longevity", href: "/services#longevity" },
    { label: "Sexual Health", href: "/services#sexual-health-men" },
    { label: "Lab Testing", href: "/services#lab-testing" },
    { label: "IV Therapy", href: "/services#iv-therapy" },
    { label: "Skin & Hair", href: "/services#skin-hair" },
    { label: "ESA Letter", href: "/services#esa-letter" },
    { label: "All Services", href: "/services" },
  ],
  resources: [
    { label: "Health Blog", href: "#resources" },
    { label: "Weight Loss 101", href: "#" },
    { label: "Longevity 101", href: "#" },
    { label: "FAQ", href: "#faq" },
    { label: "How it works", href: "#how-it-works" },
  ],
  company: [
    { label: "About us", href: "#" },
    { label: "Our doctors", href: "#" },
    { label: "For business", href: "#business" },
    { label: "State services", href: "#states" },
    { label: "Contact", href: SCHEDULE_FORM_URL },
  ],
} as const;
