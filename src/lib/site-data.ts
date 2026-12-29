export type IconName =
  | "sparkles"
  | "droplet"
  | "sun"
  | "leaf"
  | "heart"
  | "scale"
  | "trending-up"
  | "activity";

export interface FaqItem {
  question: string;
  answer: string;
}

export interface IndianSwap {
  insteadOf: string;
  tryThis: string;
  whyItHelps: string;
}

export interface ServiceItem {
  slug: string;
  title: string;
  symptomLead: string;
  shortDescription: string;
  icon: IconName;
  tag: string;
  heroSummary: string;
  symptoms: string[];
  firstConsultCovers: string[];
  indianSwaps: IndianSwap[];
  faqs: FaqItem[];
  relatedBlogSlugs: string[];
}

export interface ProgramItem {
  id: "one-time" | "4-week" | "8-week";
  name: string;
  duration: string;
  tagline: string;
  highlighted?: boolean;
  badge?: string;
  inclusions: string[];
  bestFor: string;
  followUpCadence: string;
  mealPlanStyle: string;
  revisionSupport: string;
}

export interface PrincipleItem {
  number: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface StoryFeedPost {
  id: string;
  authorType: "practitioner" | "client";
  authorName: string;
  handle: string;
  verified?: boolean;
  date: string;
  specialty: string;
  specialtySlug: string;
  body: string;
  mediaUrl?: string;
  mediaAlt?: string;
  likes: number;
  program?: string;
}

export interface ClientStory {
  id: string;
  clientName: string;
  city: string;
  specialty: string;
  specialtySlug: string;
  program: string;
  quote: string;
  date: string;
  imageUrl?: string;
}

export interface JourneyMilestone {
  id: string;
  chapter: "Clinical Training" | "Community Camps" | "Public Health Outreach";
  title: string;
  caption: string;
  image: string;
  alt: string;
  orientation: "portrait" | "landscape";
  relatedServiceSlug?: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  publishedAt: string;
  readTime: string;
  excerpt: string;
  relatedServiceSlug: string;
  coverImage: string;
  coverAlt: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
}

export const SITE = {
  name: "Arisa Nutrition",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.arisanutrition.com",
  description:
    "Clinical nutrition and sustainable Indian meal planning by Dt. Aadiba Azeemuddin, Certified Dietitian. Individual consultations for PCOS/PCOD, diabetes, thyroid care, gut health, pregnancy nutrition, sports nutrition, and weight management.",
  practitioner: {
    name: "Dt. Aadiba Azeemuddin",
    role: "Certified Dietitian",
    experience: "3+ years experience",
    email: "aadibaa004@gmail.com",
    instagramHandle: "@dt.aadiba",
    instagramUrl: "https://instagram.com/dt.aadiba",
    portrait: "/images/aadiba-portrait.jpg",
    credentials: [
      "Bachelor's in Nutrition",
      "Healthy Lifestyle & Dietetics",
      "Advanced Nutritional Science Course",
      "Certified in Therapeutic Nutrition",
    ],
  },
  proofCounters: [
    { value: "100+", label: "Clients guided one-on-one" },
    { value: "4.9", label: "Average client feedback", showStar: true },
    { value: "Bachelor's", label: "in Nutrition" },
    { value: "Certified", label: "in Therapeutic Nutrition" },
  ],
  disclaimer:
    "Educational & medical disclaimer: Nutrition consultations and articles published on Arisa Nutrition are intended for educational and dietary-support purposes only. They do not replace medical diagnosis, clinical examination, or prescribed medication. Always consult your physician or specialist regarding medical conditions, acute symptoms, pregnancy complications, or medication adjustments before changing your health regimen.",
  copyright: "© 2026 Arisa Nutrition. All rights reserved.",
};

export const SERVICES: ServiceItem[] = [
  {
    slug: "pcos-pcod",
    title: "PCOS & PCOD Care",
    symptomLead: "Irregular cycles & PCOS",
    shortDescription:
      "Steady blood-sugar pairing, anti-inflammatory Indian meals, and realistic cycle support without cutting out dal or rice.",
    icon: "sparkles",
    tag: "Hormonal Health",
    heroSummary:
      "PCOS management rarely improves with starvation diets or abrupt carb elimination. We focus on calming insulin spikes, supporting ovulation rhythms, and easing fatigue using foods your kitchen already stocks.",
    symptoms: [
      "Irregular, delayed, or unpredictable menstrual cycles",
      "Afternoon energy crashes and persistent sugar cravings",
      "Stubborn abdominal weight gain despite eating lightly",
      "Hormonal acne, hair thinning, or bloating around periods",
    ],
    firstConsultCovers: [
      "Review of recent hormone panels, HbA1c, fasting insulin, vitamin D, and B12 reports",
      "Meal-timing audit around work, college, or family dinner schedules",
      "Protein-and-fiber pairing strategies for breakfast, lunch, and evening snacks",
      "Sleep, stress, and movement routines that support cycle regularity",
    ],
    indianSwaps: [
      {
        insteadOf: "Plain poha or upma alone for breakfast",
        tryThis: "Vegetable poha paired with sprouts, paneer bhurji, or boiled eggs",
        whyItHelps: "Slows glucose absorption and keeps morning insulin steady for longer.",
      },
      {
        insteadOf: "Sweetened milk tea with biscuits at 4 PM",
        tryThis: "Roasted chana or makhana with unsweetened chai or spiced buttermilk",
        whyItHelps: "Prevents the evening sugar dip that drives late-night cravings.",
      },
      {
        insteadOf: "Refined white rice bowl with watery dal",
        tryThis: "Measured rice portion with thick dal, cooked sabzi, and curd or raita",
        whyItHelps: "Balances glycemic load while keeping home meals comforting and familiar.",
      },
    ],
    faqs: [
      {
        question: "Do I have to give up rice and roti if I have PCOS?",
        answer:
          "No. Rice and wheat rotis can stay in your meals when portioned calmly and paired with adequate protein, fiber, and healthy fats rather than eaten alone.",
      },
      {
        question: "How soon can nutrition changes reflect in cycles?",
        answer:
          "Energy, bloating, and cravings often improve within the first 3 to 4 weeks. Menstrual cycle shifts usually take 2 to 4 consistent cycles to evaluate alongside your gynecologist.",
      },
    ],
    relatedBlogSlugs: ["building-a-balanced-indian-plate-for-pcos", "steadying-energy-with-thyroid-and-blood-sugar"],
  },
  {
    slug: "diabetes",
    title: "Diabetes Support",
    symptomLead: "Stubborn blood sugar & Diabetes",
    shortDescription:
      "Practical glycemic pacing for prediabetes, Type 2 diabetes, and HbA1c care built around everyday Indian staples.",
    icon: "droplet",
    tag: "Metabolic Care",
    heroSummary:
      "Consistent blood sugar comes from rhythm, meal composition, and realistic portions—not bland boiled meals separated from the rest of your family table.",
    symptoms: [
      "Elevated fasting glucose, post-meal spikes, or rising HbA1c",
      "Post-lunch drowsiness or sudden hunger shortly after meals",
      "Confusion over which fruits, grains, or snacks fit safely",
      "Difficulty coordinating meal timing with prescribed medication",
    ],
    firstConsultCovers: [
      "Detailed look at HbA1c, fasting/PP sugar logs, lipid profile, and medications",
      "Identifying hidden carb stacking across typical Indian breakfasts and dinners",
      "Structuring meal order (fiber and protein before starches) for flatter glucose curves",
      "Safe fruit timing, travel options, and festive meal planning",
    ],
    indianSwaps: [
      {
        insteadOf: "Two plain dosas with only potato masala",
        tryThis: "Moong dal chilla or besan-oats dosa with mint chutney and paneer or curd",
        whyItHelps: "Raises protein density and significantly reduces post-breakfast glucose spikes.",
      },
      {
        insteadOf: "Fruit juice or a large mango bowl right after dinner",
        tryThis: "Whole seasonal fruit with a few soaked almonds mid-morning",
        whyItHelps: "Keeps intact fiber and separates natural sugars from heavy dinner carbs.",
      },
    ],
    faqs: [
      {
        question: "Will this replace my diabetes medication?",
        answer:
          "No. Dietary care supports your physician's treatment plan. Any medication adjustment should always be made strictly by your prescribing doctor based on your readings.",
      },
      {
        question: "Can my meals match what my family eats?",
        answer:
          "Yes. Plans are designed so you eat from the same family pot with simple plate-ratio adjustments rather than cooking separate meals.",
      },
    ],
    relatedBlogSlugs: ["steadying-energy-with-thyroid-and-blood-sugar"],
  },
  {
    slug: "thyroid-care",
    title: "Thyroid Care",
    symptomLead: "Thyroid fatigue",
    shortDescription:
      "Thoughtful meal timing around thyroid medication, micronutrient coverage, and gentle pacing for hypothyroidism and fatigue.",
    icon: "sun",
    tag: "Endocrine Support",
    heroSummary:
      "When thyroid hormones feel sluggish, aggressive calorie cuts tend to deepen exhaustion. We build nourishing plates that respect medication timing, digestion, and steady metabolism.",
    symptoms: [
      "Persistent morning fatigue, brain fog, or feeling cold easily",
      "Gradual weight gain or slowed weight loss despite low appetite",
      "Hair fall, dry skin, or sluggish digestion and constipation",
      "Uncertainty around soy, cruciferous vegetables, and tea timing",
    ],
    firstConsultCovers: [
      "Review of TSH, Free T3, Free T4, iron/ferritin, selenium, zinc, and vitamin D",
      "Safe spacing between morning thyroid medication, caffeine, calcium, and iron",
      "Clarifying real evidence on cabbage, cauliflower, and soy when cooked properly",
      "Sustainable protein and fiber targets that reduce fatigue instead of adding stress",
    ],
    indianSwaps: [
      {
        insteadOf: "Morning chai or coffee within 15 minutes of thyroid tablet",
        tryThis: "Plain water with medication, waiting 45–60 minutes before tea or breakfast",
        whyItHelps: "Protects consistent absorption of levothyroxine.",
      },
      {
        insteadOf: "Skipping meals to offset slow metabolism",
        tryThis: "Regular protein-rich meals with cooked greens, eggs/dal, and Brazil nut or pumpkin seeds",
        whyItHelps: "Supports steady energy and key micronutrients involved in thyroid conversion.",
      },
    ],
    faqs: [
      {
        question: "Do I need to avoid cauliflower, cabbage, and broccoli completely?",
        answer:
          "Generally no. Cooking cruciferous vegetables thoroughly neutralizes most goitrogenic compounds, so moderate cooked portions fit well for most people.",
      },
      {
        question: "Can diet alone cure hypothyroidism?",
        answer:
          "Diet cannot replace prescribed thyroid hormone therapy when medically indicated. Good nutrition helps improve energy, digestion, lab markers, and weight stability alongside medical care.",
      },
    ],
    relatedBlogSlugs: ["steadying-energy-with-thyroid-and-blood-sugar", "building-a-balanced-indian-plate-for-pcos"],
  },
  {
    slug: "gut-health",
    title: "Gut Health",
    symptomLead: "Gut discomfort & bloating",
    shortDescription:
      "Calm, digestive-friendly meal structure for bloating, acidity, irregularity, and sensitive stomachs without endless food fear.",
    icon: "leaf",
    tag: "Digestive Wellness",
    heroSummary:
      "Chronic bloating and acidity often stem from rushed meal timing, erratic fiber jumps, or unrecognized triggers. We stabilize digestion gently before ever considering restrictive exclusions.",
    symptoms: [
      "Daily bloating, gas, or heaviness after ordinary home meals",
      "Recurring acidity, heartburn, or late-night reflux",
      "Alternating constipation or loose stools",
      "Feeling anxious about eating outside or trying new foods",
    ],
    firstConsultCovers: [
      "Trigger-and-symptom timeline covering spice load, dairy, legumes, and meal spacing",
      "Gradual fiber titration and hydration pacing",
      "Practical Indian fermented foods (curd, chaas, kanjika, idli/dosa batter) suited to you",
      "Short, structured re-introduction guidance if elimination is ever needed",
    ],
    indianSwaps: [
      {
        insteadOf: "Raw heavy salads at dinner on a bloated stomach",
        tryThis: "Lightly sautéed vegetables with jeera, ginger, or warm moong khichdi",
        whyItHelps: "Cooked, lightly spiced fiber is much gentler on an irritated gut.",
      },
      {
        insteadOf: "Strong evening coffee on an empty stomach",
        tryThis: "Warm fennel (saunf) or ajwain infusion with a small snack first",
        whyItHelps: "Eases acid reflux triggers and calms post-work digestive tightness.",
      },
    ],
    faqs: [
      {
        question: "Will you put me on a long list of banned foods?",
        answer:
          "No. Our goal is the widest comfortable diet possible. We start with meal rhythm, cooking methods, and portion shifts before testing specific triggers.",
      },
      {
        question: "Are probiotic supplements always necessary?",
        answer:
          "Not always. Many clients respond well to consistent sleep, gentle fiber, and traditional cultured foods like homemade curd or buttermilk.",
      },
    ],
    relatedBlogSlugs: ["how-my-oncology-nutrition-internship-changed-me"],
  },
  {
    slug: "pregnancy-nutrition",
    title: "Pregnancy Nutrition",
    symptomLead: "Pregnancy nourishment",
    shortDescription:
      "Trimester-by-trimester nourishment supporting maternal energy, nausea relief, iron/folate adequacy, and gestational sugar balance.",
    icon: "heart",
    tag: "Maternal Care",
    heroSummary:
      "Pregnancy brings shifting appetites, aversions, and nutritional needs every few weeks. Your plan adapts calmly across trimesters—working alongside your obstetrician's care.",
    symptoms: [
      "First-trimester nausea, food aversions, or difficulty eating full meals",
      "Low iron, hemoglobin dips, or persistent tiredness",
      "Gestational diabetes screening concerns or rapid blood sugar fluctuations",
      "Confusion about traditional pregnancy foods, ghee, dry fruits, and safe herbs",
    ],
    firstConsultCovers: [
      "Trimester-specific calorie, protein, calcium, iron, folate, and DHA planning",
      "Small, frequent meal ideas that feel manageable during nausea or reflux",
      "Food-safety checklist for Indian home and restaurant eating",
      "Coordination points to share with your OB-GYN regarding supplements",
    ],
    indianSwaps: [
      {
        insteadOf: "Long gaps between meals followed by a heavy dinner",
        tryThis: "5–6 compact nutrient-dense meals including sattu, curd, nuts, and khichdi",
        whyItHelps: "Reduces nausea, acidity, and sharp post-meal blood sugar swings.",
      },
      {
        insteadOf: "Iron-rich foods paired immediately with milk or tea",
        tryThis: "Spinach/rajma/dates paired with lemon, amla, or guava",
        whyItHelps: "Vitamin C improves non-heme iron absorption naturally.",
      },
    ],
    faqs: [
      {
        question: "Do I need to 'eat for two' during pregnancy?",
        answer:
          "No. Nutritional quality matters far more than doubling portions. Modest calorie increases begin mainly in the second and third trimesters, tailored to your doctor's guidance.",
      },
      {
        question: "Can this help with gestational diabetes?",
        answer:
          "Yes, dietary pacing is a cornerstone alongside obstetric supervision to help keep glucose steady across the day.",
      },
    ],
    relatedBlogSlugs: ["steadying-energy-with-thyroid-and-blood-sugar"],
  },
  {
    slug: "weight-loss",
    title: "Weight Loss",
    symptomLead: "Weight loss",
    shortDescription:
      "Gradual, sustainable fat loss built on adequate protein, everyday ghar-ka-khana, and zero crash-diet rebounds.",
    icon: "scale",
    tag: "Weight Management",
    heroSummary:
      "Most weight-loss plans fail because they demand food you cannot sustain after week three. We build realistic calorie balance around foods you genuinely enjoy eating.",
    symptoms: [
      "Cycles of strict dieting followed by regaining lost weight",
      "Late-night snacking or feeling constantly hungry on low-calorie plans",
      "Busy workdays making structured meals hard to keep up",
      "Plateaued progress despite regular walking or gym sessions",
    ],
    firstConsultCovers: [
      "Realistic weekly pace aligned to your body, lab markers, and lifestyle",
      "Daily protein distribution so you preserve muscle and stay full",
      "Dining-out, travel, and weekend flexibility rules without guilt",
      "Tracking progress beyond just morning scale fluctuations",
    ],
    indianSwaps: [
      {
        insteadOf: "Skipping lunch and compensating with fried evening snacks",
        tryThis: "Balanced dal-roti-sabzi-curd lunch plus a planned protein evening snack",
        whyItHelps: "Eliminates ravenous evening hunger and supports steady adherence.",
      },
      {
        insteadOf: "Relying only on soup and salad for dinner",
        tryThis: "Two light phulkas or millet roti with grilled paneer/chicken and sabzi",
        whyItHelps: "Satisfies appetite so you sleep well instead of raiding the kitchen.",
      },
    ],
    faqs: [
      {
        question: "How much weight should I expect to lose per week?",
        answer:
          "Sustainable fat loss typically averages around 0.4 to 0.7 kg per week depending on your starting point, medical conditions, sleep, and activity level.",
      },
      {
        question: "Are exotic ingredients or protein powders mandatory?",
        answer:
          "No. We prioritize everyday Indian foods first. Supplements are only discussed if meeting protein needs through whole food is genuinely impractical.",
      },
    ],
    relatedBlogSlugs: ["building-a-balanced-indian-plate-for-pcos"],
  },
  {
    slug: "weight-gain",
    title: "Weight Gain",
    symptomLead: "Weight gain",
    shortDescription:
      "Healthy, nutrient-dense weight and strength building without junk-food bulking, sluggishness, or digestive overload.",
    icon: "trending-up",
    tag: "Weight Management",
    heroSummary:
      "Gaining weight comfortably is often just as challenging as losing it—especially with a fast metabolism or small appetite. We focus on calorie-dense, easy-to-digest Indian nourishment.",
    symptoms: [
      "Struggling to gain healthy weight despite feeling full quickly",
      "Low stamina, fatigue, or recovering weight after illness",
      "Wanting lean mass gain rather than uncomfortable bloating from heavy food",
      "Inconsistent meal schedules across college or shift work",
    ],
    firstConsultCovers: [
      "Assessing current intake, appetite cues, digestive comfort, and lab work",
      "Smart calorie density using ghee, nut butters, paneer, seeds, and smoothies",
      "Easy mid-meal additions that do not ruin your appetite for main meals",
      "Pairing nutrition with gentle strength or resistance habits",
    ],
    indianSwaps: [
      {
        insteadOf: "Large glasses of plain water right before meals",
        tryThis: "Small sips during meals and nutrient-rich liquids like lassi or banana-nut shakes between meals",
        whyItHelps: "Protects stomach space for calorie- and protein-dense food.",
      },
      {
        insteadOf: "Deep-fried street snacks to add quick calories",
        tryThis: "Stuffed paneer/aloo-besan parathas with curd and roasted seed chikki",
        whyItHelps: "Adds sustainable energy plus protein, iron, and healthy fats.",
      },
    ],
    faqs: [
      {
        question: "Can I gain weight cleanly if I have a small appetite?",
        answer:
          "Yes. Liquid calories, slightly higher healthy-fat additions, and compact protein snacks make it much easier to eat comfortably without feeling stuffed.",
      },
      {
        question: "Is vegetarian weight gain realistic?",
        answer:
          "Completely. Dairy, lentils, sprouts, paneer, tofu, soy chunks, nuts, seeds, and balanced grains provide ample building blocks.",
      },
    ],
    relatedBlogSlugs: ["how-my-oncology-nutrition-internship-changed-me"],
  },
  {
    slug: "sports-nutrition",
    title: "Sports Nutrition",
    symptomLead: "Sports nutrition",
    shortDescription:
      "Pre-workout fueling, recovery timing, hydration, and body-composition support for runners, lifters, and active amateurs.",
    icon: "activity",
    tag: "Performance",
    heroSummary:
      "Whether you are training for a 10K, lifting consistently after work, or rebuilding stamina, well-timed food improves output, recovery, and joint resilience.",
    symptoms: [
      "Hitting a wall mid-workout or feeling dizzy during morning sessions",
      "Persistent soreness and sluggish recovery between training days",
      "Unsure how to time carbohydrates and protein around early or late workouts",
      "Trying to build strength while staying lean and well-hydrated",
    ],
    firstConsultCovers: [
      "Mapping energy intake to training intensity, volume, and rest days",
      "Simple Indian pre- and post-workout fuel options for home or office bags",
      "Electrolyte and hydration targets suited to warm Indian climates",
      "Evidence-based discussion of supplements only where genuinely useful",
    ],
    indianSwaps: [
      {
        insteadOf: "Training fasted for long intense morning runs",
        tryThis: "Banana, two dates, or toast with peanut butter 30–45 minutes before",
        whyItHelps: "Delivers accessible glycogen so workout quality and recovery improve.",
      },
      {
        insteadOf: "Waiting 3 hours after training to eat",
        tryThis: "A quick protein-plus-carb anchor like eggs on toast, curd-poha, or paneer wrap within 60–90 minutes",
        whyItHelps: "Supports muscle repair and stabilizes afternoon energy.",
      },
    ],
    faqs: [
      {
        question: "Do I have to take whey protein or creatine?",
        answer:
          "No. Food comes first. Supplements are strictly optional and discussed only when they safely fill a real convenience or performance gap.",
      },
      {
        question: "Do you work with vegetarian athletes?",
        answer:
          "Yes. High-protein vegetarian fueling is a core part of our planning using accessible Indian staples.",
      },
    ],
    relatedBlogSlugs: ["building-a-balanced-indian-plate-for-pcos"],
  },
];

export const PROGRAMS: ProgramItem[] = [
  {
    id: "one-time",
    name: "One-Time Consultation",
    duration: "45–60 minute session",
    tagline: "Focused clarity when you need a clinical assessment and a grounded starting plan.",
    inclusions: [
      "45–60 minute one-on-one video consultation",
      "Review of current eating habits, routine, and available lab reports",
      "Customized foundational Indian meal framework tailored to your goal",
      "Written summary of practical swaps and immediate next steps",
    ],
    bestFor: "First-time guidance, second opinions, or checking whether your current routine aligns with your labs.",
    followUpCadence: "Single session (no ongoing follow-ups)",
    mealPlanStyle: "Foundational meal guide",
    revisionSupport: "Summary notes delivered after call",
  },
  {
    id: "4-week",
    name: "4-Week Nutrition Program",
    duration: "4 weeks · Weekly check-ins",
    tagline: "Structured rhythm and steady accountability to turn good advice into daily habits.",
    highlighted: true,
    badge: "Most chosen",
    inclusions: [
      "Comprehensive initial 1-on-1 clinical consultation",
      "Personalized weekly Indian meal plans adapted to your kitchen",
      "Weekly follow-up check-ins and gentle progress tracking",
      "Structured email check-in support for plan clarifications",
      "Dining-out and busy-day backup meal options",
    ],
    bestFor: "PCOS, thyroid care, diabetes pacing, gut resets, or building a reliable weight-management routine.",
    followUpCadence: "Weekly 1-on-1 check-ins",
    mealPlanStyle: "Personalized & adjusted weekly",
    revisionSupport: "Structured email clarifications",
  },
  {
    id: "8-week",
    name: "8-Week Transformation Program",
    duration: "8 weeks · Full lifestyle guidance",
    tagline: "Deeper habit rebuilding for complex goals, travel schedules, and lasting change.",
    inclusions: [
      "Comprehensive initial assessment plus full lab-context review",
      "Iterative bi-weekly and weekly meal-plan refinements as life moves",
      "Practical Indian meal-prep ideas for busy weeks",
      "Lifestyle coaching covering sleep, stress, hydration, and activity",
      "Maintenance roadmap at week 8 so results hold long after the program",
    ],
    bestFor: "Long-term metabolic support, sustainable weight loss/gain, pregnancy trimesters, or multi-condition care.",
    followUpCadence: "Weekly check-ins + milestone reviews",
    mealPlanStyle: "Fully iterative + meal-prep playbook",
    revisionSupport: "Ongoing structured check-ins & maintenance plan",
  },
];

export const PRINCIPLES: PrincipleItem[] = [
  {
    number: "01",
    title: "No crash diets",
    description:
      "We do not prescribe 900-calorie starvation charts or sudden food bans that trigger rebound hunger and fatigue.",
  },
  {
    number: "02",
    title: "Indian kitchen-friendly",
    description:
      "Plans are built around dal, roti, rice, sabzi, idli, poha, curd, and regional staples your household already cooks.",
  },
  {
    number: "03",
    title: "Therapeutic nutrition focus",
    description:
      "Guidance is anchored in clinical nutrition science, lab context, and respectful coordination with your physician.",
  },
  {
    number: "04",
    title: "Step-by-step pacing",
    description:
      "Small, durable changes each week beat overwhelming overhauls you abandon by Thursday.",
  },
  {
    number: "05",
    title: "Ongoing structured follow-ups",
    description:
      "Real life includes festivals, travel, exams, and late meetings—follow-ups keep your plan moving with you.",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Choose a time",
    description: "Share your primary goal, preferred program, and a time window that fits your week.",
  },
  {
    step: "02",
    title: "Verify your email",
    description: "Confirm your inbox so we keep communication private, spam-free, and unlock health details securely.",
  },
  {
    step: "03",
    title: "Meet 1-on-1",
    description: "Sit down virtually with Dt. Aadiba to discuss symptoms, routines, food preferences, and lab reports.",
  },
  {
    step: "04",
    title: "Receive your plan",
    description: "Get a practical, Indian food-friendly meal structure written clearly without confusing jargon.",
  },
  {
    step: "05",
    title: "Adjust as life moves",
    description: "Check in regularly to refine portions, troubleshoot cravings, and navigate real-world weeks.",
  },
];

export const HOME_FAQS: FaqItem[] = [
  {
    question: "Will I have to eat separate, exotic meals from my family?",
    answer:
      "No. Every plan is built around regular Indian home cooking—dal, rice, roti, sabzi, poha, idli, curd, and seasonal produce—with clear portion and protein pairings so you can usually eat from the same family pot.",
  },
  {
    question: "How are consultations conducted?",
    answer:
      "All consultations are held virtually over a scheduled 1-on-1 video call. Once you submit the booking intake form and verify your email, you will receive confirmation details and pricing directly via email.",
  },
  {
    question: "Should I share lab reports before our first session?",
    answer:
      "If you have recent blood work (such as HbA1c, thyroid panel, lipid profile, CBC, vitamin D, or B12), having it handy is very helpful. You will be able to share detailed health context privately after email verification—never through a public form.",
  },
  {
    question: "How do you pace PCOS, diabetes, or thyroid nutrition care?",
    answer:
      "Slowly and steadily. We start with meal timing, protein distribution, and practical Indian staple swaps rather than drastic restrictions. Clinical markers typically improve over weeks and months alongside your doctor's supervision.",
  },
  {
    question: "Why is there no public WhatsApp button or phone number on the website?",
    answer:
      "To protect client privacy and keep inquiries organized without spam, every new consultation begins through our structured booking form on /book. Verified inquiries receive a direct email response from the clinic.",
  },
  {
    question: "Is nutrition consulting a substitute for my doctor's advice?",
    answer:
      "No. Arisa Nutrition provides evidence-informed dietary and lifestyle education. Consultations do not replace medical diagnosis, emergency care, or prescribed medications. Always consult your physician before adjusting any medical treatment.",
  },
];

export const FEED_POSTS: StoryFeedPost[] = [
  {
    id: "pcos-rice-note",
    authorType: "practitioner",
    authorName: "Dt. Aadiba Azeemuddin",
    handle: "@dt.aadiba",
    verified: true,
    date: "2026-12-21",
    specialty: "PCOS & PCOD Care",
    specialtySlug: "pcos-pcod",
    body: "Quick reminder for anyone newly diagnosed with PCOS: you do not have to quit rice or roti. Pair a measured portion with thick dal, cooked sabzi, and curd or eggs. Notice how different your 4 PM energy feels within a week.",
    mediaUrl: "/images/illustrations/pcos.jpg",
    mediaAlt: "Editorial illustration of dal, leafy greens, and sesame seeds",
    likes: 48,
  },
  {
    id: "thyroid-chai-window",
    authorType: "practitioner",
    authorName: "Dt. Aadiba Azeemuddin",
    handle: "@dt.aadiba",
    verified: true,
    date: "2026-12-14",
    specialty: "Thyroid Care",
    specialtySlug: "thyroid-care",
    body: "If you take a morning thyroid tablet, try keeping a 45–60 minute gap with plain water before your first cup of chai or coffee. One tiny routine shift often makes absorption noticeably steadier.",
    mediaUrl: "/images/illustrations/thyroid.jpg",
    mediaAlt: "Editorial illustration of morning chai spaced from water under a rising terracotta sun",
    likes: 62,
  },
  {
    id: "diet-camp-2-recap",
    authorType: "practitioner",
    authorName: "Dt. Aadiba Azeemuddin",
    handle: "@dt.aadiba",
    verified: true,
    date: "2026-11-29",
    specialty: "Diabetes Support",
    specialtySlug: "diabetes",
    body: "Wrapped up Diet Camp 2.0 this week. Most questions at the desk were surprisingly simple: when to eat fruit, how much rice fits with sugar readings, and what to pack for long workdays. Practical beats perfection every time.",
    mediaUrl: "/images/achievements/diet-camp-2.jpg",
    mediaAlt: "Community nutrition consultation desk during Diet Camp 2.0",
    likes: 74,
  },
  {
    id: "gut-dinner-tip",
    authorType: "practitioner",
    authorName: "Dt. Aadiba Azeemuddin",
    handle: "@dt.aadiba",
    verified: true,
    date: "2026-11-11",
    specialty: "Gut Health",
    specialtySlug: "gut-health",
    body: "If raw salads make you feel bloated at night, pause them for two weeks. Switch to lightly cooked sabzi with jeera and ginger or a small bowl of warm moong khichdi. Your gut usually prefers warm, cooked fiber late in the evening.",
    mediaUrl: "/images/illustrations/gut-health.jpg",
    mediaAlt: "Editorial illustration of warm khichdi, ginger slices, and fennel seeds",
    likes: 53,
  },
  {
    id: "maasika-2-recap",
    authorType: "practitioner",
    authorName: "Dt. Aadiba Azeemuddin",
    handle: "@dt.aadiba",
    verified: true,
    date: "2026-10-18",
    specialty: "PCOS & PCOD Care",
    specialtySlug: "pcos-pcod",
    body: "Grateful for the honest small-group conversations with students at Maasika Mohatsav 2.0. Talking openly about iron-rich snacks, cramps, and irregular cycles early saves years of confusion later.",
    mediaUrl: "/images/achievements/maasika-mohatsav-2.jpg",
    mediaAlt: "Small-group interactive nutrition discussion at Maasika Mohatsav 2.0",
    likes: 89,
  },
];

export const SEEDED_CLIENT_STORIES: ClientStory[] = [
  {
    id: "story-ananya-pcos",
    clientName: "Ananya R.",
    city: "Hyderabad",
    specialty: "PCOS & PCOD Care",
    specialtySlug: "pcos-pcod",
    program: "8-Week Transformation Program",
    quote:
      "I stopped fearing rice and afternoon snacks. Within two months my energy steadied, my sugar cravings quieted down, and the plan actually fit into my office tiffin.",
    date: "2026-10-12",
  },
  {
    id: "story-meera-thyroid",
    clientName: "Meera K.",
    city: "Bengaluru",
    specialty: "Thyroid Care",
    specialtySlug: "thyroid-care",
    program: "4-Week Nutrition Program",
    quote:
      "Simple things like spacing my morning tablet and tea properly—and adding enough protein to breakfast—made a noticeable difference to my afternoon fatigue.",
    date: "2026-09-28",
  },
  {
    id: "story-farhan-diabetes",
    clientName: "Farhan S.",
    city: "Pune",
    specialty: "Diabetes Support",
    specialtySlug: "diabetes",
    program: "4-Week Nutrition Program",
    quote:
      "I expected a strict list of boiled food. Instead, Aadiba adjusted how I paired my usual dal, roti, and dinner timing so my readings felt much calmer alongside my doctor's care.",
    date: "2026-09-04",
  },
  {
    id: "story-priya-gut",
    clientName: "Priya D.",
    city: "Mumbai",
    specialty: "Gut Health",
    specialtySlug: "gut-health",
    program: "4-Week Nutrition Program",
    quote:
      "Years of feeling bloated after ordinary dinners eased once we slowed down my fiber changes, shifted meal spacing, and cooked my vegetables more gently.",
    date: "2026-08-19",
  },
  {
    id: "story-sana-pregnancy",
    clientName: "Sana M.",
    city: "Hyderabad",
    specialty: "Pregnancy Nutrition",
    specialtySlug: "pregnancy-nutrition",
    program: "8-Week Transformation Program",
    quote:
      "During my second trimester I had no energy to plan meals. Having calm, reassuring Indian snack ideas that worked around nausea took so much pressure off my week.",
    date: "2026-07-30",
  },
  {
    id: "story-rohan-sports",
    clientName: "Rohan V.",
    city: "Chennai",
    specialty: "Sports Nutrition",
    specialtySlug: "sports-nutrition",
    program: "One-Time Consultation",
    quote:
      "One honest session fixed my pre-run fueling and recovery meals using regular vegetarian staples instead of expensive supplements.",
    date: "2026-07-11",
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "how-my-oncology-nutrition-internship-changed-me",
    title: "What working with cancer patients taught me about food",
    category: "Notes",
    publishedAt: "2026-07-14",
    readTime: "4 min read",
    excerpt:
      "During my internship at Jarurat Care Foundation, I learned that listening matters just as much as the diet chart.",
    relatedServiceSlug: "gut-health",
    coverImage: "/images/illustrations/blog-compassionate-care.jpg",
    coverAlt: "Editorial illustration of two warm cups of tea, an open notebook, and an olive branch",
    sections: [
      {
        heading: "Why clinical listening comes first",
        paragraphs: [
          "My time with Jarurat Care Foundation began with a simple desire to understand how food supports people when their bodies are under real medical stress. While physicians guide diagnosis and treatment, thoughtful nutrition helps patients rebuild strength, tolerate meals, and move through recovery with steadier energy.",
          "Before entering that room, I thought good dietetics was mostly about neat tables and nutrient ratios. Very quickly I learned it is equally about listening—asking what actually tastes tolerable today, what a family can realistically cook, and where fatigue gets in the way.",
        ],
      },
      {
        heading: "Small wins compound quietly",
        paragraphs: [
          "After months of careful follow-ups and gentle adjustments, one patient called to share that her reports had finally returned to normal. That single phone call captured why I chose therapeutic nutrition over loud fitness trends.",
          "Whether someone is recovering from illness, navigating PCOS, or managing blood sugar at home, nutrition works best when it is patient, individualized, and free of guilt.",
        ],
      },
    ],
  },
  {
    slug: "building-a-balanced-indian-plate-for-pcos",
    title: "You do not have to quit rice for PCOS",
    category: "PCOS",
    publishedAt: "2026-10-02",
    readTime: "5 min read",
    excerpt:
      "How to pair dal, roti, rice, and everyday protein so your afternoon energy stops crashing.",
    relatedServiceSlug: "pcos-pcod",
    coverImage: "/images/illustrations/pcos.jpg",
    coverAlt: "Editorial illustration of a balanced bowl of dal, leafy greens, and sesame seeds",
    sections: [
      {
        heading: "Why cutting carbs completely often backfires",
        paragraphs: [
          "Many women with PCOS are told to stop eating rice, wheat, or fruit overnight. For a week or two, the restriction looks decisive; by week four, fatigue, cravings, and social stress usually pull everything back off track.",
          "Instead of chasing zero carbs, focus on how quickly a meal turns into blood glucose. Pairing carbohydrates with protein, cooked vegetables, and modest healthy fats slows digestion and helps insulin stay steadier.",
        ],
      },
      {
        heading: "The simple three-part plate check",
        paragraphs: [
          "At lunch and dinner, aim for one clear protein anchor (dal plus paneer, tofu, curd, eggs, fish, or chicken), generous cooked sabzi for fiber, and a comfortable measured portion of roti, rice, or millet.",
          "Breakfast matters just as much. Moving from plain poha or toast alone to a protein-supported morning meal often quiets the 4 PM sweet craving within days.",
        ],
      },
    ],
  },
  {
    slug: "steadying-energy-with-thyroid-and-blood-sugar",
    title: "When to drink chai if you take a thyroid tablet",
    category: "Thyroid & Sugar",
    publishedAt: "2026-11-18",
    readTime: "4 min read",
    excerpt:
      "Small timing changes in the morning and at dinner that help with fatigue and post-meal sugar spikes.",
    relatedServiceSlug: "thyroid-care",
    coverImage: "/images/illustrations/thyroid.jpg",
    coverAlt: "Editorial illustration of morning chai spaced from water under a rising terracotta sun",
    sections: [
      {
        heading: "Start with medication and morning rhythm",
        paragraphs: [
          "For people taking morning thyroid medication, sipping tea or coffee too soon can quietly interfere with absorption. Leaving a calm 45 to 60 minute window with plain water—before breakfast or caffeine—is one of the simplest evidence-based habits to build.",
          "Likewise, delaying your first meal until noon when blood sugar is sensitive often triggers mid-afternoon crashes. A modest, protein-anchored breakfast sets a much steadier pace.",
        ],
      },
      {
        heading: "Order matters at the family table",
        paragraphs: [
          "You rarely need separate cooking. Starting lunch or dinner with a few bites of cooked vegetables and protein before digging into rice or roti helps smooth post-meal glucose rises—especially helpful if you manage both thyroid fatigue and borderline HbA1c.",
        ],
      },
    ],
  },
];

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: "samraksha-training",
    chapter: "Clinical Training",
    title: "Hospital Nutrition & Dietetics Training",
    caption:
      "Completing supervised clinical nutrition training at Samraksha Super Speciality Hospital, translating therapeutic protocols into practical ward and home diets.",
    image: "/images/achievements/award-ceremony.jpg",
    alt: "Dt. Aadiba Azeemuddin holding her Certificate of Training in Nutrition and Dietetics at Samraksha Super Speciality Hospital",
    orientation: "portrait",
    relatedServiceSlug: "gut-health",
  },
  {
    id: "nutrition-summit-2026",
    chapter: "Clinical Training",
    title: "Food Tech & Nutrition Summit 2026",
    caption:
      "Recognized at Vaagdevi Degree & P.G. College's Food Tech & Nutrition Summit for contributions to practical food science and nutrition education.",
    image: "/images/achievements/community-nutrition-moment.jpg",
    alt: "Dt. Aadiba Azeemuddin receiving recognition on stage at the Food Tech and Nutrition Summit 2026",
    orientation: "landscape",
  },
  {
    id: "diet-camp-1",
    chapter: "Community Camps",
    title: "Diet Camp 1.0",
    caption:
      "One-on-one consultations, height-weight screening, and practical meal-pairing discussions during our first community diet camp.",
    image: "/images/achievements/diet-camp-1.jpg",
    alt: "Dt. Aadiba Azeemuddin writing dietary assessment notes during Diet Camp 1.0",
    orientation: "landscape",
    relatedServiceSlug: "weight-loss",
  },
  {
    id: "diet-camp-2",
    chapter: "Community Camps",
    title: "Diet Camp 2.0",
    caption:
      "Returning for a second camp to help adults manage everyday energy, blood sugar habits, and realistic home-cooked portions.",
    image: "/images/achievements/diet-camp-2.jpg",
    alt: "Community nutrition consultation desk during Diet Camp 2.0",
    orientation: "landscape",
    relatedServiceSlug: "diabetes",
  },
  {
    id: "nutrition-week",
    chapter: "Community Camps",
    title: "Nutrition Week Screening",
    caption:
      "Blood-pressure checks paired with calm, everyday nutrition conversations for women balancing work, family meals, and fatigue.",
    image: "/images/achievements/nutrition-week.jpg",
    alt: "Women receiving blood pressure and nutrition guidance during Nutrition Week",
    orientation: "landscape",
    relatedServiceSlug: "thyroid-care",
  },
  {
    id: "maasika-mohatsav-1",
    chapter: "Public Health Outreach",
    title: "Maasika Mohatsav",
    caption:
      "Open, stigma-free menstrual health and iron-nutrition outreach with adolescent schoolgirls—laying the foundation for lifelong hormonal care.",
    image: "/images/achievements/maasika-mohatsav.jpg",
    alt: "Group photo with school students during the Maasika Mohatsav menstrual health outreach program",
    orientation: "landscape",
    relatedServiceSlug: "pcos-pcod",
  },
  {
    id: "maasika-mohatsav-2",
    chapter: "Public Health Outreach",
    title: "Maasika Mohatsav 2.0",
    caption:
      "Closer small-group sessions answering students' honest questions about periods, anemia, snacks, and daily energy.",
    image: "/images/achievements/maasika-mohatsav-2.jpg",
    alt: "Small-group interactive nutrition discussion with students at Maasika Mohatsav 2.0",
    orientation: "landscape",
    relatedServiceSlug: "pcos-pcod",
  },
  {
    id: "public-health-talk",
    chapter: "Public Health Outreach",
    title: "Public Health Nutrition Talk",
    caption:
      "Sharing approachable lessons on home food, growth, and nourishment—turning clinical dietetics into conversations everyone can use.",
    image: "/images/achievements/public-health-nutrition.jpg",
    alt: "Dt. Aadiba Azeemuddin speaking with students during a Public Health Nutrition session",
    orientation: "landscape",
    relatedServiceSlug: "pregnancy-nutrition",
  },
];

export const SPECIALTY_OPTIONS = SERVICES.map((s) => ({
  slug: s.slug,
  title: s.title,
}));

export const SERVICE_BY_SLUG = new Map(SERVICES.map((s) => [s.slug, s]));
export const BLOG_BY_SLUG = new Map(BLOG_POSTS.map((p) => [p.slug, p]));
export const PROGRAM_BY_ID = new Map(PROGRAMS.map((p) => [p.id, p]));
