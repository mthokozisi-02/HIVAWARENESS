import { FaShieldAlt, FaCircle } from "react-icons/fa";
import { CgPill } from "react-icons/cg";
import { MdEmergency } from "react-icons/md";
import { PiTestTubeFill } from "react-icons/pi";
import { BsLockFill } from "react-icons/bs";

// ============================================================
// PREVENTION INFORMATION MOCK DATA
// ============================================================
export const MOCK_PREVENTION_DATA = [
  {
    id: 1,
    category: "condoms",
    title: "Male Condoms",
    subtitle: "Most accessible HIV & pregnancy prevention method",
    effectiveness: 98,
    icon: FaShieldAlt,
    color: "#0ea5e9",
    description:
      "Male condoms are thin sheaths worn over the penis during sex. When used correctly and consistently, they are highly effective at preventing both HIV transmission and unintended pregnancy.",
    howToUse: [
      "Check the expiry date and packaging for damage.",
      "Pinch the tip to leave space and unroll over an erect penis.",
      "Use water-based lubricant to reduce breakage risk.",
      "Hold the base when withdrawing after sex.",
      "Use a new condom for every act of sex.",
    ],
    sideEffects: [
      "Latex allergy (use polyurethane alternatives)",
      "Reduced sensation for some users",
    ],
    myths: [
      {
        myth: "Condoms reduce pleasure significantly.",
        fact: "Modern condoms are thin; many people report little or no difference.",
      },
      {
        myth: "Two condoms are better than one.",
        fact: "Double condoms increase friction and breakage risk.",
      },
    ],
    tags: ["HIV Prevention", "Pregnancy Prevention", "STI Protection"],
  },
  {
    id: 2,
    category: "prep",
    title: "PrEP (Pre-Exposure Prophylaxis)",
    subtitle: "Daily pill that prevents HIV in HIV-negative people",
    effectiveness: 99,
    icon: CgPill,
    color: "#8b5cf6",
    description:
      "PrEP is a daily antiretroviral medication taken by HIV-negative people to prevent HIV infection. When taken consistently, it reduces the risk of HIV from sex by about 99%.",
    howToUse: [
      "Get an HIV test to confirm you are HIV-negative.",
      "Consult a healthcare provider for a prescription.",
      "Take one pill daily at the same time.",
      "Get HIV tests and kidney function checks every 3 months.",
      "Do not miss doses — consistency is key.",
    ],
    sideEffects: [
      "Nausea (usually resolves after 2–4 weeks)",
      "Headaches",
      "Decreased kidney function (rare)",
      "Bone density changes (rare)",
    ],
    myths: [
      {
        myth: "PrEP cures HIV.",
        fact: "PrEP prevents HIV but does not cure it.",
      },
      {
        myth: "PrEP protects against all STIs.",
        fact: "PrEP only prevents HIV, not other STIs — use condoms for full protection.",
      },
    ],
    tags: ["HIV Prevention", "Daily Medication", "LGBTQ+ Friendly"],
  },
  {
    id: 3,
    category: "birth-control",
    title: "Birth Control Pills",
    subtitle: "Daily oral hormonal contraceptive",
    effectiveness: 99,
    icon: FaCircle,
    color: "#ec4899",
    description:
      "Birth control pills are oral contraceptives containing synthetic hormones (estrogen and progesterone) that prevent ovulation, thicken cervical mucus, and thin the uterine lining.",
    howToUse: [
      "Take one pill every day at the same time.",
      "Start on the first day of your period or as instructed.",
      "Use backup contraception for the first 7 days.",
      "Do not skip pills — consistency is crucial.",
      "Consult a doctor if you are on other medications.",
    ],
    sideEffects: [
      "Nausea",
      "Breast tenderness",
      "Mood changes",
      "Spotting between periods",
      "Decreased libido",
    ],
    myths: [
      {
        myth: "The pill causes infertility.",
        fact: "Fertility returns quickly after stopping the pill.",
      },
      {
        myth: "You need a break from the pill.",
        fact: "It is safe to take continuously under medical guidance.",
      },
    ],
    tags: ["Pregnancy Prevention", "Hormonal", "Prescription Required"],
  },
  {
    id: 4,
    category: "emergency",
    title: "Emergency Contraception (EC)",
    subtitle: "Used after unprotected sex to prevent pregnancy",
    effectiveness: 95,
    icon: MdEmergency,
    color: "#f59e0b",
    description:
      "Emergency contraception (EC) can prevent pregnancy after unprotected sex or contraceptive failure. It is NOT an abortion pill. It works best when taken as soon as possible after sex.",
    howToUse: [
      "Take within 72 hours of unprotected sex (the sooner the better).",
      "Some types (e.g., ella) work up to 5 days after.",
      "Available over the counter at most pharmacies.",
      "Take with or without food.",
      "Use regular contraception going forward.",
    ],
    sideEffects: [
      "Nausea",
      "Vomiting",
      "Irregular bleeding",
      "Headaches",
      "Breast tenderness",
    ],
    myths: [
      {
        myth: "EC is the same as the abortion pill.",
        fact: "EC prevents pregnancy; it does not terminate an existing one.",
      },
      {
        myth: "EC can be used as regular contraception.",
        fact: "EC is a backup method, not a routine contraceptive — it is less effective.",
      },
    ],
    tags: ["Emergency Use", "Pregnancy Prevention", "Over the Counter"],
  },
  {
    id: 5,
    category: "testing",
    title: "HIV Testing",
    subtitle: "Know your status — the first step in prevention",
    effectiveness: 100,
    icon: PiTestTubeFill,
    color: "#10b981",
    description:
      "Regular HIV testing is essential for prevention. Knowing your status allows you to access treatment if positive or take preventive measures if negative. Testing is confidential and often free.",
    howToUse: [
      "Visit a clinic, pharmacy, or community health centre.",
      "Home test kits are available and easy to use.",
      "Testing involves a blood or oral swab sample.",
      "Results are available in 15–30 minutes for rapid tests.",
      "Test every 3–6 months if sexually active with multiple partners.",
    ],
    sideEffects: [
      "Emotional anxiety around results (counselling is available)",
    ],
    myths: [
      {
        myth: "I would know if I had HIV.",
        fact: "Many people have no symptoms for years — the only way to know is to test.",
      },
      {
        myth: "HIV testing is not confidential.",
        fact: "HIV tests are fully confidential and often anonymous.",
      },
    ],
    tags: ["HIV Prevention", "Free Services", "Diagnosis"],
  },
  {
    id: 6,
    category: "dual-protection",
    title: "Dual Protection",
    subtitle:
      "Protect against both HIV and unintended pregnancy simultaneously",
    effectiveness: 99,
    icon: BsLockFill,
    color: "#14b8a6",
    description:
      "Dual protection means using two methods simultaneously: typically a condom (for STI/HIV prevention) combined with a hormonal method (for pregnancy prevention). This is the most comprehensive approach.",
    howToUse: [
      "Combine a condom with a hormonal method like the pill, injection, or implant.",
      "Use condoms consistently and correctly every time.",
      "Maintain your hormonal method as directed.",
      "Communicate openly with your partner.",
      "Regular testing for HIV and STIs is still recommended.",
    ],
    sideEffects: ["Side effects depend on the hormonal method chosen."],
    myths: [
      {
        myth: "Using two methods is unnecessary.",
        fact: "No single method is 100% effective against both HIV and pregnancy — dual protection maximises safety.",
      },
    ],
    tags: ["HIV Prevention", "Pregnancy Prevention", "Comprehensive"],
  },
];

// ============================================================
// SERVICES MOCK DATA
// ============================================================
export const MOCK_SERVICES = [
  {
    id: 1,
    name: "Campus Health Centre",
    type: "clinic",
    address: "Main Campus, Block A",
    phone: "012 345 6789",
    hours: "Mon–Fri: 08:00–16:30",
    services: [
      "HIV Testing",
      "Contraceptives",
      "STI Screening",
      "PrEP Initiation",
    ],
    isYouthFriendly: true,
    isFree: true,
    distance: "0.2 km",
    rating: 4.8,
  },
  {
    id: 2,
    name: "Student Wellness & Counselling",
    type: "counseling",
    address: "Student Centre, Room 204",
    phone: "012 345 6800",
    hours: "Mon–Thu: 09:00–17:00, Fri: 09:00–13:00",
    services: [
      "Mental Health Support",
      "Relationship Counselling",
      "Anonymous Advice",
    ],
    isYouthFriendly: true,
    isFree: true,
    distance: "0.3 km",
    rating: 4.9,
  },
  {
    id: 3,
    name: "City Youth HIV Testing Centre",
    type: "testing",
    address: "45 Freedom Street, City Centre",
    phone: "012 456 7890",
    hours: "Mon–Sat: 07:30–18:00",
    services: [
      "Rapid HIV Testing",
      "Viral Load Testing",
      "CD4 Count",
      "ART Initiation",
    ],
    isYouthFriendly: true,
    isFree: true,
    distance: "1.5 km",
    rating: 4.7,
  },
  {
    id: 4,
    name: "Clicks Pharmacy",
    type: "pharmacy",
    address: "Campus Square Mall",
    phone: "012 789 0123",
    hours: "Mon–Sun: 08:00–20:00",
    services: [
      "Emergency Contraception",
      "Condoms",
      "OTC Medications",
      "Home HIV Test Kits",
    ],
    isYouthFriendly: false,
    isFree: false,
    distance: "0.8 km",
    rating: 4.5,
  },
  {
    id: 5,
    name: "Love Life Youth Centre",
    type: "counseling",
    address: "12 Unity Avenue",
    phone: "012 555 0199",
    hours: "Tue–Sat: 10:00–18:00",
    services: [
      "Peer Education",
      "HIV Counselling",
      "Reproductive Health",
      "Youth Support Groups",
    ],
    isYouthFriendly: true,
    isFree: true,
    distance: "2.1 km",
    rating: 4.9,
  },
  {
    id: 6,
    name: "Regional Hospital ARV Clinic",
    type: "clinic",
    address: "Hospital Road, North Campus",
    phone: "012 999 1234",
    hours: "Mon–Fri: 07:00–15:00",
    services: ["ART", "PrEP", "PMTCT", "TB/HIV Co-infection"],
    isYouthFriendly: false,
    isFree: true,
    distance: "3.0 km",
    rating: 4.3,
  },
];

// ============================================================
// TESTIMONIALS MOCK DATA
// ============================================================
export const MOCK_TESTIMONIALS = [
  {
    id: 1,
    nickname: "Anonymous Student",
    rating: 5,
    message:
      "This platform gave me the confidence to get tested. The information is clear, non-judgmental, and really helpful. I finally understood PrEP properly!",
    createdAt: "2025-03-10T10:30:00Z",
    avatar: "AS",
  },
  {
    id: 2,
    nickname: "Concerned Youth",
    rating: 5,
    message:
      "I love how private it is. I could ask the AI assistant questions I was too embarrassed to ask a doctor. Got all the answers I needed about emergency contraception.",
    createdAt: "2025-03-15T14:20:00Z",
    avatar: "CY",
  },
  {
    id: 3,
    nickname: "Health Advocate",
    rating: 4,
    message:
      "Great resource for young people. The myths vs facts section busted so many things I thought I knew. Would love to see more info on female condoms.",
    createdAt: "2025-04-02T09:15:00Z",
    avatar: "HA",
  },
  {
    id: 4,
    nickname: "First Year Student",
    rating: 5,
    message:
      "Found out about a testing centre I never knew existed using the services directory. Went in, got tested — negative! Now I know about dual protection too.",
    createdAt: "2025-04-20T16:45:00Z",
    avatar: "FY",
  },
  {
    id: 5,
    nickname: "Peer Educator",
    rating: 4,
    message:
      "I share this platform with my peers during our sessions. The filter feature is brilliant — students can choose exactly what they want to learn about.",
    createdAt: "2025-05-01T11:00:00Z",
    avatar: "PE",
  },
];

// ============================================================
// CHAT FALLBACK RESPONSES
// ============================================================
export const MOCK_CHAT_RESPONSES = [
  {
    keywords: ["prep", "pre-exposure", "prophylaxis"],
    reply:
      "PrEP (Pre-Exposure Prophylaxis) is a daily medication taken by HIV-negative people to prevent HIV infection. When taken consistently, it reduces the risk of getting HIV from sex by about 99%. You need a prescription and regular check-ups every 3 months. Would you like to know more about how to access PrEP?",
    suggestions: [
      "Where can I get PrEP?",
      "What are the side effects of PrEP?",
      "How long before PrEP is effective?",
    ],
  },
  {
    keywords: ["condom", "condoms"],
    reply:
      "Condoms are one of the most effective and accessible ways to prevent both HIV and other STIs, as well as unintended pregnancy. Male condoms are 98% effective when used correctly every time. Female condoms are also available. Always check the expiry date and use water-based lubricant!",
    suggestions: [
      "How do I use a condom correctly?",
      "What is dual protection?",
      "Where can I get free condoms?",
    ],
  },
  {
    keywords: ["test", "testing", "status", "hiv test"],
    reply:
      "Getting tested for HIV is a critical step in prevention. Testing is confidential, often free, and takes only 15–30 minutes with a rapid test. You can visit your campus health centre, a youth clinic, or even buy a home test kit. It is recommended to test every 3–6 months if you are sexually active with multiple partners.",
    suggestions: [
      "Where can I test near me?",
      "How often should I test?",
      "What happens if I test positive?",
    ],
  },
  {
    keywords: ["emergency", "morning after", "plan b", "ec"],
    reply:
      "Emergency contraception (EC) can prevent pregnancy after unprotected sex. It works best when taken as soon as possible — ideally within 72 hours, but some types work up to 5 days after. EC is NOT the same as the abortion pill and does not terminate an existing pregnancy. You can buy it over the counter at most pharmacies.",
    suggestions: [
      "Is emergency contraception safe?",
      "How effective is EC?",
      "Where can I buy EC?",
    ],
  },
  {
    keywords: ["birth control", "pill", "contraception", "contraceptive"],
    reply:
      "Birth control pills are over 99% effective at preventing pregnancy when taken correctly — one pill every day at the same time. They do not protect against HIV or STIs, so pairing them with condoms (dual protection) is strongly recommended for comprehensive protection.",
    suggestions: [
      "What are the side effects of birth control pills?",
      "What is dual protection?",
      "Do I need a prescription for the pill?",
    ],
  },
  {
    keywords: ["hiv", "aids", "difference", "what is"],
    reply:
      "HIV (Human Immunodeficiency Virus) is a virus that attacks the immune system. AIDS (Acquired Immunodeficiency Syndrome) is the late stage of HIV infection when the immune system is severely damaged. With modern antiretroviral treatment (ART), people living with HIV can live long, healthy lives and never develop AIDS. Early testing and treatment are key!",
    suggestions: [
      "How is HIV transmitted?",
      "Can HIV be cured?",
      "What is ART/antiretroviral therapy?",
    ],
  },
  {
    keywords: ["dual protection", "dual", "double protection"],
    reply:
      "Dual protection means using two prevention methods at once — typically a condom for HIV/STI protection AND a hormonal method like the pill or injection for pregnancy prevention. This is the most comprehensive approach for sexually active young people. Neither method alone is 100% effective against both risks.",
    suggestions: [
      "What hormonal methods work with dual protection?",
      "Where can I get contraception?",
      "How effective is dual protection?",
    ],
  },
  {
    keywords: [], // Default fallback
    reply:
      "Thank you for your question! While I am an educational AI assistant focused on HIV and pregnancy prevention, I want to make sure you get accurate information. For personalized advice, please visit your campus health centre or call a youth helpline. Is there something specific about HIV prevention, pregnancy prevention, or sexual health I can help explain?",
    suggestions: [
      "What is PrEP?",
      "How do condoms work?",
      "Where can I get tested?",
    ],
  },
];
