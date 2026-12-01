// Copy comes from Daliya's "Manastej website: final copy" (Nov 30, 2026).
// Structure (slots, counts, section order) is unchanged from main: only the strings differ.
// Doc copy that has no slot in main's layout is listed in the PR description, not forced in.

// Pages first (main's nav style), then in-page anchors for the homepage sections (mobile menu + footer).
export const nav = [
  { href: "/features", label: "Features" },
  { href: "/for-teams", label: "For Teams" },
  { href: "/individuals", label: "Individuals" },
  { href: "/therapists", label: "Therapists" },
  { href: "/privacy", label: "Privacy" },
  { href: "/team", label: "Team" },
];
export const navSections = [
  { href: "#about", label: "The app" },
  { href: "#technology", label: "Care" },
  { href: "#audience", label: "Who It's For" },
  { href: "#faq", label: "Questions" },
];

export const contactEmail = "info@manastej.com";
export const contactPhone = "+91 99038 12807";
export const contactPhoneHref = "tel:+919903812807";

export const hero = {
  eyebrow: "Manastej",
  title: "Burnout starts in the calendar. So do we.",
  sub: "Manastej sees when someone has too much work, helps them say no, and gives them private care their company never sees",
  body: "",
  quote: "Measure the work, not the person.",
  tagline: "Your company sees teams. Never you.",
  pillars: ["My Shield", "Pushback Copilot", "Fair Assign", "Honest Deadlines"],
  steps: ["See it early", "Fix it fairly", "Prove it", "Care included"],
  ctaPrimary: "See how it works",
  ctaSecondary: "Book a demo",
};

export const problem = {
  label: "The problem",
  title: "Billions spent on wellness. Where's the return?",
  body: "Webinars, apps and team-building days try to fix the person. Burnout comes from the work. Manastej fixes the work, and shows what overwork costs you in rupees.",
  stats: [
    { label: "Poor mental health costs Indian employers about", value: "$14B", note: "a year, mostly from people working while unwell and people leaving (Deloitte India, 2022)" },
    { label: "Spots burnout building", value: "Weeks early", note: "A private radar watches 28 days of your capacity. The nudge goes to you only." },
    { label: "Surveys needed", value: "None", note: "No surveys. Team totals only." },
    { label: "Raw data is deleted after", value: "90 days", note: "A monthly data receipt shows exactly what we used." },
  ],
  failuresLabel: "Measure the work, not the person",
  failures: [
    { who: "For individuals", title: "Talk to someone, on your own terms.", body: "Asha: Our AI companion, there at 2 a.m. She hands you to a real person when you need one." },
    { who: "For therapists", title: "Less paperwork.", body: "A clearer picture between sessions. Become a founding therapist and help shape the Manastej care network." },
    { who: "For HR and leaders", title: "See it early", body: "Change-pressure warnings, capacity forecasts and a Monday rebalance." },
  ],
};

export const about = {
  label: "01 / The app",
  title: "A calm space in your pocket",
  body: "A calm space in your pocket. Built for iPhone and Android.",
  audiences: [
    { k: "The app", title: "Your own garden", body: "A 3D garden and pond where Teju, your companion, waves, waters plants and rests. Tap the water and watch it ripple." },
    { k: "The app", title: "Check in by touch", body: "Slide glowing arcs and leaf sliders to log mood, energy and sleep in seconds." },
    { k: "The app", title: "Tideways", body: "Sail with Teju to a breathing cove, a spot to set a worry down, or a beacon that connects you to a listener or therapist." },
  ],
};

export const features = {
  label: "02 / Features",
  title: "Everything Manastej does",
  body: "Fix the work, protect the person, care when it's hard, and stay well every day. All in one app.",
  items: [
    { tag: "01 / Fix the work", title: "Honest Deadlines", body: "The earliest date your team can really deliver, and what rushing would cost.", note: "What rushing would force, such as two people working at 120%." },
    { tag: "02 / Fix the work", title: "Load Debt", body: "Overwork tracked like money owed, with its cost in rupees.", note: "Every hour over a healthy limit is logged as debt, paid back only in real recovery weeks." },
    { tag: "03 / Protect your time", title: "Focus Shield and Pushback Copilot", body: "Protects your time and helps you say no kindly.", note: "Urgent asks and VIPs still get through. Undo within 24 hours." },
    { tag: "04 / Protect your time", title: "Private burnout radar", body: "Warns you weeks early, and only you.", note: "The nudge goes to you only. Never your manager or HR." },
    { tag: "05 / Care when it's hard", title: "Live session helper", body: "Notes in English, Hindi, Bengali and Tamil, with a crisis alert built in.", note: "Catches crisis words, including in Hindi and Hinglish." },
    { tag: "06 / A calm space in your pocket", title: "Teju's garden", body: "A calm 3D garden that never punishes a missed day.", note: "Miss a day and you lose nothing. No countdowns, no guilt." },
  ],
};

export const orgs = {
  label: "03 / Shield",
  title: "Measure the work,",
  subtitle: "not the person.",
  body: "Manastej shows HR and team leads how full every team really is, and helps fix it without watching anyone.",
  items: [
    { tag: "01 / Shield", title: "My Shield", body: "See how full your week really is. When new work comes in, it suggests yes, later, or a teammate with time. You can undo any answer for 24 hours." },
    { tag: "02 / Shield", title: "Pushback Copilot", body: "Say no kindly. One tap writes a polite reply to too much work, late-night asks or clashing deadlines." },
    { tag: "03 / Shield", title: "For team leads", body: "Fair Assign shows who has room. Honest Deadlines shows the earliest date your team can really deliver." },
    { tag: "04 / Shield", title: "For HR", body: "Get warned when a team's pressure rises. No surveys. Team totals only." },
  ],
  causes: ["Too much work", "Late-night asks", "Clashing deadlines", "Growing project scope"],
};

export const privacy = {
  label: "04 / Privacy",
  title: "Your company sees teams. Never you.",
  body: "Nothing from your camera, voice or messages ever reaches your employer. No screenshots, keystroke tracking or app tracking. Ever.",
  items: [
    { title: "What we never collect", body: "Screenshots, webcam recordings, app or website names, window titles, keystrokes or mouse movements." },
    { title: "Data receipts", body: "A receipt every month. Raw data is deleted after 90 days." },
    { title: "Glass box", body: "See the same team numbers HR sees." },
    { title: "Privacy noise", body: "Team numbers get a little statistical noise, and groups under 8 people are hidden, so no one can be singled out." },
  ],
};

export const tech = {
  label: "05 / Care",
  title: "Support for every hard moment",
  body: "",
  items: [
    { title: "Asha", body: "Our AI companion, there at 2 a.m. She hands you to a real person when you need one." },
    { title: "Mann Ka Dost", body: "Trained peer listeners on a call, one tap away. Human to human." },
    { title: "Humdard", body: "Licensed therapists by video. An AI helper takes notes live in English, Hindi, Bengali and Tamil, so your therapist can focus on you." },
    { title: "Your daily plan", body: "After each session, your routine, breathing and meals update, so you keep getting better between sessions." },
    { title: "Urgent help", body: "Need someone right now? Mann Ka Dost is one tap away, and if you need more help, they connect you to a therapist." },
  ],
};

export const audience = {
  label: "06 / First pilots",
  title: "Pick your path.",
  body: "We're opening our first pilots.",
  items: [
    { title: "For individuals", body: "Be first to try Asha, Mann Ka Dost and Humdard.", cta: "waitlist" as const },
    { title: "For therapists", body: "Help shape the care network from day one.", cta: "therapist" as const },
    { title: "For HR and leaders", body: "See it work with your team's real questions.", cta: "demo" as const },
  ],
};

export const join = {
  label: "07 / Get Started",
  title: "Fix the work. Protect the person.",
  body: "See it work with your team's real questions.",
  cta: "Book a demo",
  closing: "Measure the work, not the person.",
};

export const team = {
  label: "Our Team",
  title: "The people behind Manastej",
  members: [
    {
      name: "Daliya Chakraborty",
      role: "Founder & CEO",
      photo: "/team/daliya.webp",
      bio: "Before founding Manastej, Daliya Chakraborty spent five years on the frontlines of Indian education and institutional systems - where she witnessed firsthand how traditional organizations fail the human mind. Surrounded by silent burnout, lagging indicators, and one-size-fits-all interventions, she realized that the mental wellness crisis wasn’t just a clinical problem; it was an infrastructure failure.\n\nRefusing to wait for a legacy industry to modernize, Daliya became a self-taught systems architect. Leveraging Python, Firebase, and Gemini AI, she single-handedly engineered Manastej’s foundational stack - from its proprietary Cognitive Flow Tracker to its clinical access architecture and billing engine. By approaching mental health through the lens of a geographer, educator, and data technologist - rather than traditional clinical orthodoxy - she designed what institutions were missing: a shift from reactive crisis management to proactive, predictive care.\n\nThat relentless bias for action defines her career. A Republic Day NCC representative, Governor’s Silver Medalist, and author of How I Built the Hiring Velocity Method™, Daliya combines military-grade discipline with deep human empathy - building the next generation of behavioural infrastructure where every mind is seen, supported, and valued.",
    },
    {
      name: "Haresh Sainaath S",
      role: "Technical Lead",
      photo: "/team/haresh.webp",
      bio: "In an industry obsessed with quick patches, Haresh Sainaath operates on a foundational truth: hacks don’t scale; systems do. Bridging AI & ML studies at Sri Krishna College of Technology with relentless production execution, he engineers infrastructure where performance is the ultimate user experience. Moving effortlessly across Rust, Tauri, Next.js, Python, and LangGraph, he pairs telemetry-first backends with 60fps motion-led interfaces. From shipping Nexa Ride to the Apple App Store at Dendo to building voice-driven industrial automation at Tenneco, his bias for action is unmistakable. With 27 architected builds - including real-time AI flood rescue engines (ReliefStream) and hybrid RAG pipelines - Haresh doesn’t just write code. Blending systems-level precision with AI innovation, he builds resilient digital infrastructure designed to perform when it matters most.",
    },
    {
      name: "Ashwath Srinivasan",
      role: "AI & ML Lead",
      photo: "/team/ashwath.webp",
      bio: "Building intelligence beyond algorithms, Ashwath Srinivasan specialises in Agentic AI, LLM fine-tuning, and advanced RAG architectures. With hands-on experience at Hexaware Technologies and expertise in LangGraph, Python, and neural networks, he transforms complex AI concepts into reliable, measurable solutions. From improving model accuracy to engineering intelligent automation, he brings research-driven innovation to the forefront.\n\nAt Manastej, he drives the intelligence powering human-centred innovation.",
    },
    { name: "Disha", role: "HR Analyst", photo: "/team/disha.webp", bio: "HR Analyst at Manastej, working at the intersection of people analytics, organisational wellbeing and technology. Led the “Jo Koi Nahi Sunta, Hum Sunte Hain” campaign, encouraging people to share real stories of mental health struggles, resilience and personal transformation through blogs and social media. Also built technology projects, including PRAVAH, a real-time flood hazard alert and GIS decision-support platform, and an AI-based multilingual handwritten character recognition system. Passionate about combining analytical thinking, innovation and human-centric initiatives to create meaningful impact." },
    { name: "Vedant Bhamare", role: "AI + Full Stack Engineer", photo: "/team/vedant.webp", bio: "AI and full stack engineer specialising in agentic AI, multi-agent systems and generative AI, with 13+ applications built from concept to deployment. His signature project, InsightGen, uses LangGraph agents and a RAG pipeline to turn scattered institutional documents into evidence-grounded NAAC reports. Works across Python, FastAPI, LangChain, Next.js and MongoDB, and placed in the Top 10 of 200 teams at the ByteCamp Hackathon. At Manastej, he builds the AI workflows, backend and app experience." },
    { name: "Srishti Anand", role: "AI & ML Engineer", photo: "/team/srishti.webp", bio: "Core team member working on LLM training, fine-tuning and evaluation, turning insights from Manastej's apps into useful intelligence, and on VUCA AI, which reads workplace patterns for volatility, uncertainty, complexity and ambiguity. Experienced in generative AI, multi-agent systems and RAG, she built FinAgentX, a multi-agent investment decision-support platform, SmartFarm AI for crop disease detection, and WanderAI, a multi-agent travel planner. Focused on practical, explainable and dependable AI." },
  ]
};

// ---------- Pages that do not exist on main (new routes) ----------
export type Item = { title: string; body: string };
export const ctas = {
  demo: { label: "Book a demo", href: `mailto:${contactEmail}?subject=${encodeURIComponent("Manastej demo request")}` },
  waitlist: { label: "Join the waitlist", href: `mailto:${contactEmail}?subject=${encodeURIComponent("Join the waitlist")}` },
  therapist: { label: "Become a founding therapist", href: `mailto:${contactEmail}?subject=${encodeURIComponent("Become a founding therapist")}` },
};
export type CtaKey = keyof typeof ctas;
export const seo = {
  home: {
    title: "Manastej | Stop Burnout: Therapy for Teams & Individuals",
    description:
      "Manastej spots overload early, helps people say no to work they can't fit, and offers private therapy for teams and individuals.",
  },
  features: {
    title: "Manastej Features | Shield, Fair Assign, Private Care",
    description:
      "Honest deadlines, fair task sharing, a private burnout radar, peer listeners and AI-assisted therapy. See everything Manastej does.",
  },
  forTeams: {
    title: "Employee Mental Health Platform for Teams | Manastej",
    description:
      "See which teams are overloaded weeks early, share work fairly, and give every employee private therapy. HR sees team totals only. Book a demo.",
  },
  therapists: {
    title: "Become a Founding Therapist | Manastej",
    description:
      "Live session notes in English, Hindi, Bengali and Tamil, a clear view between sessions, and you sign off every note. Join as a founding therapist.",
  },
  individuals: {
    title: "Talk to a Peer Listener or Therapist | Manastej",
    description:
      "Talk to Mann Ka Dost peer listeners, chat with Asha at any hour, or book video therapy with a licensed therapist. Pay as you go. Join the waitlist.",
  },
  privacy: {
    title: "Privacy at Manastej | Your Company Sees Teams, Never You",
    description:
      "No surveys, no screen tracking, team totals only, monthly data receipts and 90-day deletion. See exactly how Manastej protects your data.",
  },
  // TODO(seo): the doc gives no title or meta description for /team. It inherits the homepage values until they are supplied.
};

export const featuresPage = {
  title: "Everything Manastej does",
  lede: "Fix the work, protect the person, care when it's hard, and stay well every day. All in one app.",
  signature: [
    { title: "Honest Deadlines", body: "The earliest date your team can really deliver, and what rushing would cost." },
    { title: "Load Debt", body: "Overwork tracked like money owed, with its cost in rupees." },
    { title: "Focus Shield and Pushback Copilot", body: "Protects your time and helps you say no kindly." },
    { title: "Private burnout radar", body: "Warns you weeks early, and only you." },
    { title: "Live session helper", body: "Notes in English, Hindi, Bengali and Tamil, with a crisis alert built in." },
    { title: "Teju's garden", body: "A calm 3D garden that never punishes a missed day." },
  ] as Item[],
  signatureArt: ["deadline", "debt", "shield", "radar", "session", "garden"] as const,
  // TODO(asset): doc design calls for a real screen on each signature card.
  groups: [
    {
      id: "fix-the-work",
      title: "For teams and leaders: fix the work",
      items: [
        { title: "Change-aware load", body: "An hour of chaotic work counts as heavier than an hour of calm work." },
        { title: "Breathing room", body: "Every team keeps 15% of its time free, and projects per person are capped." },
        { title: "Cooling-off", body: "48 hours of calm after a sudden reorganisation." },
        { title: "Priority clash alert", body: "When two managers want different things done first, it flags the clash so they agree on one order." },
        { title: "Fair Assign", body: "Skips anyone already full, and shares tough work and growth work fairly." },
        { title: "Monday rebalance", body: "Every Monday, it suggests up to three task swaps that match skills and due dates." },
        { title: "Honest Deadlines", body: "The earliest date your team can really deliver, and what rushing would force, such as two people working at 120%." },
        { title: "Meeting Sunset", body: "Finds meetings people keep skipping and suggests a written update instead." },
        { title: "Change budget", body: "100 change points a quarter for reorganisations, priority switches and tool changes, so change doesn't pile up." },
        { title: "Leave planner", body: "Finds quiet weeks for real holidays with cover arranged, then eases people back at 50%, 75%, then 100%." },
        { title: "Manager Shield", body: "Shows the hidden load on leads with too many people reporting to them." },
        { title: "Learning hours", body: "Compares the training time people were promised with the time actually kept free on calendars. Learning isn't bought, it's scheduled." },
        { title: "Learn-to-Unload", body: "Pairs teammates with an overloaded expert, so one person stops being the bottleneck." },
        { title: "Load Debt and burnout cost", body: "Every hour over a healthy limit is logged as debt, paid back only in real recovery weeks. Its cost shows in rupees or dollars: sick days, tired half-speed work and people leaving." },
        { title: "Sustainable Work Rating", body: "A grade from A+ to D for fair workload, overtime paid back, after-hours habits and focus time. When a team hits crunch, it can unlock emergency support credits." },
      ] as Item[],
    },
    {
      id: "protect-your-time",
      title: "For you: protect your time",
      items: [
        { title: "Focus Shield", body: "Near your limit or after hours, it suggests a written update, moves the ask to tomorrow's first free slot, or passes it to someone with room. Urgent asks and VIPs still get through. Undo within 24 hours." },
        { title: "Pushback Copilot", body: "Kind, ready-made replies for too much work, late-night asks, clashing deadlines and growing project scope." },
        { title: "Brain Dump", body: "Talk or type out the clutter for 60 seconds. Get a calm three-step list pinned to your day, and a 60-second breathing reset." },
        { title: "Private burnout radar", body: "Watches your capacity over 28 days and spots exhaustion building weeks early. The nudge goes to you only. Never your manager or HR." },
      ] as Item[],
    },
    {
      id: "care-when-its-hard",
      title: "Care when it's hard",
      items: [
        { title: "Asha", body: "An AI companion for any hour, who hands over to a person when needed." },
        { title: "Mann Ka Dost", body: "Trained peer listeners on a call. Human to human. See who's free right now, save favourites and rate the call afterwards." },
        { title: "Humdard", body: "Licensed therapists by video, with RCI registration tracked, easy booking, private notes and a record of every consent." },
        { title: "Live session helper", body: "Transcribes sessions in English, Hindi, Bengali and Tamil, and marks moments like anxiety, low mood, body tension, tiredness, trauma or crisis for the therapist." },
        { title: "Crisis alert", body: "Catches crisis words, including in Hindi and Hinglish, and shows the therapist or listener national crisis steps straight away." },
        { title: "Body-and-words check", body: "With consent, notices when someone says \"I'm fine\" but their heart rate or voice shows stress. Only the therapist sees it." },
        { title: "Calm, wired or shut down", body: "Shows the therapist, live, whether the client seems calm (Sattva), wired (Rajas) or shut down (Tamas)." },
        { title: "Safety first", body: "Safety checks stop the AI from overreacting, and offer a quick grounding prompt called Pause for Peace." },
        { title: "Session timeline", body: "Tap any line of the session to see how the client was doing at that moment." },
        { title: "Therapist in control", body: "The therapist confirms, edits or rejects every AI note, then signs a SOAP report and a kind, plain summary for the client." },
      ] as Item[],
    },
    {
      id: "the-mobile-app",
      title: "A calm space in your pocket",
      items: [
        { title: "Teju's garden", body: "A 3D garden and pond you can turn, zoom and touch. Tap the water for ripples, and watch Teju wave, hop, water plants or rest on the bridge." },
        { title: "Keepsakes, not streaks", body: "Showing up earns blossoms, stone lanterns and Pond Stones for seven days of check-ins. Miss a day and you lose nothing. No countdowns, no guilt." },
        { title: "Check in by touch", body: "Glowing arcs, moonlit sleep waves, battery gauges and leaf sliders make logging mood, energy and sleep take seconds. Reduced-motion mode included." },
        { title: "Tideways voyages", body: "Sail with Teju to Stillwater Cove for a 30, 60 or 90-second breathing pause, Driftwood Workshop to set a worry down or pick one next step, or Signal Hill to reach a listener or therapist in one tap." },
        { title: "Sadhana Sanctuary", body: "Four calm spaces with 3 to 10-minute practices for breathing, overthinking, drawing or writing, body grounding and noticing nature, plus therapist-led programmes." },
        { title: "One app, four journeys", body: "The app changes for individuals, employees, Mann Ka Dost listeners and Humdard therapists. Therapists get their schedule, clients, earnings, call controls and session reports on the phone." },
        { title: "Works offline", body: "Your journal and profile stay on your phone, sign-in is encrypted, and you can export a backup in one tap." },
      ] as Item[],
    },
    {
      id: "stay-well-every-day",
      title: "Stay well every day",
      items: [
        { title: "Dinacharya", body: "A 24-hour plan for wired (Rajas), drained (Tamas) or balanced (Sattva) days. It mixes CBT and ACT practices, breathing such as Nadi Shodhana and Bhramari, morning sunlight, warm water and protected focus time." },
        { title: "Gut-friendly meals", body: "Easy recipes, night-before prep reminders and budget grocery swaps." },
        { title: "Character Story", body: "Your day as a friendly animated story: calm, energised or low." },
        { title: "Gentle nudges", body: "Soft reminders through the day to drink water, breathe or put the screen down, without notification stress." },
        { title: "Arogya Hub", body: "Ayurvedic and wellness products and sleep kits, with a cart, saved addresses, wallet and order history. If you're stressed at checkout, it asks for a 5-second \"need or want?\" breath first." },
        { title: "Health sync", body: "Works with Apple Health, Android Health Connect and Strava. Steps are never double-counted, sleep that crosses midnight counts correctly, and GPS routes and run names are stripped out. Your wearable data never reaches your employer." },
      ] as Item[],
    },
    {
      id: "privacy-you-can-check",
      title: "Privacy you can check",
      items: [
        { title: "What we never collect", body: "Screenshots, webcam recordings, app or website names, window titles, keystrokes or mouse movements." },
        { title: "Data receipts", body: "A receipt every month. Raw data is deleted after 90 days." },
        { title: "Glass box", body: "See the same team numbers HR sees." },
        { title: "Privacy noise", body: "Team numbers get a little statistical noise, and groups under 8 people are hidden, so no one can be singled out." },
        { title: "Purpose lock", body: "Blocks any attempt to rate one person's performance." },
        { title: "Consent", body: "See and withdraw every permission, anytime." },
      ] as Item[],
    },
  ],
  ctas: ["demo", "waitlist", "therapist"] as CtaKey[],
};

export const forTeams = {
  title: "See overload before it becomes a resignation.",
  lede: "Manastej shows HR and team leads how full every team really is, and helps fix it without watching anyone.",
  items: [
    { title: "See it early", body: "Change-pressure warnings, capacity forecasts and a Monday rebalance." },
    { title: "Fix it fairly", body: "Fair Assign, Honest Deadlines, Meeting Sunset and a quarterly change budget." },
    { title: "Prove it", body: "Load Debt shows what overwork costs in rupees, and the Sustainable Work Rating grades you from A+ to D." },
    { title: "Care included", body: "Every employee gets Asha, Mann Ka Dost and Humdard, privately." },
  ] as Item[],
  stat: "Poor mental health costs Indian employers about $14 billion a year (Deloitte India, 2022).",
  ctas: ["demo"] as CtaKey[],
};

export const therapists = {
  title: "Less paperwork. A clearer picture between sessions.",
  lede: "Become a founding therapist and help shape the Manastej care network.",
  points: [
    "Live notes in English, Hindi, Bengali and Tamil, with key moments marked for you.",
    "Keep or remove every AI note, then sign the report.",
    "See how your client slept and felt in the week before each session.",
    "Your client gets a daily plan, so progress continues between sessions.",
    "Your schedule, clients, earnings and referrals in one place, on web and phone.",
  ],
  ctas: ["therapist"] as CtaKey[],
};

export const individuals = {
  title: "Talk to someone, on your own terms.",
  lede: "Your company doesn't offer Manastej? Use it on your own.",
  items: [
    { title: "Asha", body: "An AI companion at any hour." },
    { title: "Mann Ka Dost", body: "Trained peer listeners on a call." },
    { title: "Humdard", body: "Video therapy with a licensed therapist." },
    { title: "Teju's garden and Tideways", body: "Calm check-ins and breathing, with no guilt streaks." },
  ] as Item[],
  pricing: "Pay as you go from a wallet.",
  ctas: ["waitlist"] as CtaKey[],
};

export const privacyPage = {
  title: "Your company sees teams. Never you.",
  sections: [
    { title: "What we use", body: "Meeting times and attendee counts, tasks and due dates, and anything you choose to log." },
    { title: "What we never collect", body: "Screenshots, webcam recordings, app or website names, window titles, keystrokes or mouse movements." },
  ] as Item[],
  whoTitle: "Who sees what:",
  whoHead: ["Who", "What they see"],
  who: [
    ["You", "Everything about you"],
    ["Your team lead", "Free hours for their own team only"],
    ["HR", "Team totals for groups of 8 or more, with privacy noise"],
    ["Your therapist", "Your sessions, with your consent"],
    ["Your employer", "Never your health data, therapy or journal"],
  ],
  controls: { title: "Your controls", body: "A data receipt every month, raw data deleted after 90 days, and every consent can be withdrawn anytime." },
  // TODO(copy): "AI and your data" (which AI services process data, where it is stored, whether it trains AI models)
  // and the "Privacy policy · Terms of use" links are left out until confirmed.
};



// ---------- Add-on homepage sections (copy from the doc, same wording) ----------
export const guilt = {
  label: "The app",
  title: "No guilt",
  em: "streaks",
  body: "Miss a day and you lose nothing. No countdowns, no pressure.",
};

export const checks = {
  label: "Privacy you can check",
  title: "Privacy you can",
  em: "check.",
  items: [
    { title: "Purpose lock", body: "Blocks any attempt to rate one person's performance." },
    { title: "Consent", body: "See and withdraw every permission, anytime." },
    { title: "Every look is logged", body: "Teams under 8 people stay hidden, and every time HR looks at team numbers, it's logged." },
  ],
  whoTitle: "Who sees what",
  whoHead: ["Who", "What they see"],
  who: [
    ["You", "Everything about you"],
    ["Your team lead", "Free hours for their own team only"],
    ["HR", "Team totals for groups of 8 or more, with privacy noise"],
    ["Your therapist", "Your sessions, with your consent"],
    ["Your employer", "Never your health data, therapy or journal"],
  ],
};

export const faq = {
  label: "Questions",
  title: "Questions",
  items: [
    { q: "Is Manastej employee monitoring?", a: "No. We only see when meetings happen, never what they're about. HR sees team totals, never names." },
    { q: "Can my manager see my data?", a: "No. Managers and HR see totals for teams of 8 or more. Your therapy, chats, tracker and journal are only yours." },
    { q: "Is it free for employees?", a: "Yes. When your company offers Manastej, your company pays. Individuals can also join on their own and pay as they go." },
    { q: "What does it cost an organisation?", a: "A simple price per employee, per month. Book a demo for a quote." },
    { q: "Which languages does it support?", a: "Therapy sessions can be transcribed in English, Hindi, Bengali and Tamil." },
    { q: "Who is Mann Ka Dost?", a: "Trained peer listeners who hear you out. If you need more help, they connect you to a therapist." },
    { q: "Is Asha a therapist?", a: "No. Asha is an AI companion for everyday support. For therapy, book a session on Humdard." },
    // TODO(copy): "Does my data train AI models?" is left out until the team confirms the answer.
    // TODO(copy): app display languages are still to be added to the languages answer.
  ],
};

// Neutral UI microcopy for the subpages. Approved strings only.
export const pagesUi = {
  illustrative: "Illustrative",
  illustrativeOnly: "Illustrative only",
  holdToBreathe: "Hold to breathe",
  breatheIn: "Breathe in",
  breatheOut: "Breathe out",
  keep: "Keep",
  remove: "Remove",
  signed: "Signed by you",
  viewAs: "View as",
  hidden: "Hidden",
  undo: "Undo",
  moveTo: "Move to Thursday",
  booked: "37 of 40 hours booked",
  scrollHint: "Scroll",
  tomorrow: "Tomorrow 9:00",
  hourLine: "40 h",
  team: "Team",
  capacity: "Capacity",
  week: "Week",
  rupee: "₹",
};
