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
    title: "Manastej Features | My Shield, Fair Assign, Private Care",
    description:
      "See overload weeks early, share work fairly, defend your week with My Shield, and get private care. HR sees anonymous team totals only.",
  },
  forTeams: {
    title: "Stop Burnout Before It Costs You People | Manastej for HR",
    description:
      "See which teams are overloaded weeks early, share work fairly, test decisions before you make them, and give every employee private care. HR sees anonymous totals for teams of 8 or more. Book a demo.",
  },
  therapists: {
    title: "Become a Founding Therapist | Manastej",
    description:
      "Your Clinical Ledger writes up every session in English, Hindi, Bengali or Tamil. You check and sign every note. Join as a founding therapist.",
  },
  individuals: {
    title: "Talk to a Peer Listener or Therapist | Manastej",
    description:
      "An AI companion any hour, a real listener on a call, or video therapy with a licensed therapist. Private, pay as you go.",
  },
  privacy: {
    title: "Privacy at Manastej | Your Company Sees Teams, Never You",
    description:
      "No surveys, no screen tracking, anonymous team totals only, and 90-day deletion. Built for DPDP, GDPR and the EU AI Act.",
  },
  // TODO(seo): the doc gives no title or meta description for /team. It inherits the homepage values until they are supplied.
};

export const featuresPage = {
  title: "Catch overload early. Keep care private.",
  lede: "Two apps, one engine. It measures real workload, defends your week, and brings private care when it's hard.",
  signature: [
    { title: "Honest Deadlines", body: "The earliest date your team can truly deliver, and what rushing would cost. Test a change first with the Impact Simulator." },
    { title: "Load Debt", body: "Every hour of overwork is logged like money owed, and priced in rupees." },
    { title: "My Shield and Pushback Copilot", body: "Sees your real week, answers new requests for you, and drafts the kind reply. One tap undoes it." },
    { title: "Private burnout radar", body: "Warns you weeks early. Only you see it." },
    { title: "Clinical Ledger", body: "After every session, AI writes up the notes and a plan for the therapist to check." },
    { title: "Teju's garden", body: "A calm 3D garden that never punishes a missed day." },
  ] as Item[],
  signatureArt: ["deadline", "debt", "shield", "radar", "session", "garden"] as const,
  // TODO(asset): doc design calls for a real screen on each signature card.
  groups: [
    {
      id: "fix-the-work",
      title: "For HR and team leads: fix the work, not the person",
      items: [
        { title: "True load", body: "Adds up meetings, tasks and hidden work against each person's limit, so everyone sees room, near the limit, or full." },
        { title: "Team capacity", body: "Each team's load and a forecast up to a year ahead, with suggested task moves and a hiring case when a team stays full." },
        { title: "Team requests", body: "One front door for requests to a team. Each one is routed, tracked and counted, so nothing skips the capacity check." },
        { title: "Load Budgets", body: "Every team gets an hours budget. Meetings and requests are priced in time and money, with a warning before the budget runs out." },
        { title: "Fair Assign", body: "Gives work to whoever really has free hours, fairly shared over time. Nobody is suggested without time before the deadline." },
        { title: "Monday rebalance", body: "Every week it suggests a few task swaps. Both people can say yes or no." },
        { title: "Honest Deadlines", body: "The earliest date your team can truly deliver, and what rushing would cost." },
        { title: "Impact Simulator", body: "Test a decision first: a new project, a moved deadline, people moving teams, fewer meetings. See which teams would tip over, and when." },
        { title: "VUCA pressure score", body: "How much change each team is absorbing, worked out from work patterns, not surveys. It warns you when the score jumps." },
        { title: "Workday cockpit", body: "Meeting hours, after-hours work and focus time for each team, and how work flows between teams." },
        { title: "Hidden-load check", body: "Spots the quiet person carrying too much unseen work, mentoring or reviews. Only their lead sees who." },
        { title: "Executive view", body: "One page for leadership: how full the organisation is, where the risk sits, and what to do next. With an action plan you can track." },
        { title: "Ask Copilot", body: "Ask HR questions in plain words and get answers from team-level data only." },
        { title: "Load Debt", body: "Every hour over a healthy limit is logged like money owed and paid back only by real recovery. Its cost shows in rupees." },
        { title: "Sustainable Work Rating", body: "A simple grade from A+ to D for how sustainably each team works. Connects to your HR system, no double entry." },
      ] as Item[],
    },
    {
      id: "protect-your-time",
      title: "For you: your week, defended",
      items: [
        { title: "My Shield", body: "Near your limit it answers new requests for you: accept, defer, send a written update, pass to a teammate with room, or ask your lead. You see the reason, and one tap undoes any answer." },
        { title: "Pushback Copilot", body: "Kind, ready-made replies for too much work, late-night asks and clashing deadlines." },
        { title: "Hidden work counts", body: "Count the mentoring, interviews, reviews and support that never show on a task list." },
        { title: "Private burnout radar", body: "Spots exhaustion building weeks early. The nudge goes to you only, never your manager or HR." },
        { title: "Recovery after crunch", body: "After a crunch week it lowers your limit for a while, so rest is planned, not hoped for." },
        { title: "Your rules", body: "Switch automatic answers on or off, set quiet hours and priority contacts, and choose whether to accept passed-on work." },
      ] as Item[],
    },
    {
      id: "care-when-its-hard",
      title: "When it's hard: private care",
      items: [
        { title: "Asha", body: "An AI companion for any hour, with safety limits and a handover to a person when needed." },
        { title: "Mann Ka Dost", body: "A trained peer listener, human to human. See who's free right now, save favourites, rate the call." },
        { title: "Humdard", body: "Licensed therapists by video. Book in a few taps, consent asked before recording, a summary afterwards." },
        { title: "Clinical Ledger", body: "After each session, AI writes the notes and a plan in English, Hindi, Bengali and Tamil, and marks moments like anxiety, low mood, body tension, tiredness, trauma or crisis for the therapist." },
        { title: "Crisis alert", body: "Catches crisis words, including in Hindi and Hinglish, and shows the therapist or listener the right next steps straight away." },
        { title: "Safety first", body: "The AI companion stays within safe limits, offers a calming pause, and hands over to a person when needed." },
        { title: "Therapist in control", body: "The therapist checks, edits or removes every AI line, then signs the SOAP report and a plain summary for the client." },
        { title: "Healing plan", body: "The plan agreed with your therapist, with small steps between sessions." },
      ] as Item[],
    },
    {
      id: "the-mobile-app",
      title: "A calm space in your pocket",
      items: [
        { title: "Teju's garden", body: "A little 3D garden you can turn and touch. Tap the pond for ripples and Teju waves, hops and waters the plants." },
        { title: "Keepsakes, not streaks", body: "Check in and your garden grows: blossoms, lanterns, pond stones. Miss a day and nothing is lost." },
        { title: "Daily tracker", body: "A 30-second log of energy, sleep, stress recovery, focus and mood. AI turns it into plain-language insights, just for you." },
        { title: "Tideways voyages", body: "Sail with Teju to Stillwater Cove to breathe for 30, 60 or 90 seconds, Driftwood Workshop to set a worry down or pick one next step, or Signal Hill to reach a listener or therapist in one tap." },
        { title: "Sadhana Sanctuary", body: "Calm spaces for breathing, grounding and meditation, in 3 to 10 minutes." },
        { title: "Two apps, one engine", body: "The web app is for HR, leads and therapists; the phone app is for your own care and your Shield alerts. Both show the same numbers." },
      ] as Item[],
    },
    {
      id: "stay-well-every-day",
      title: "Stay well every day",
      items: [
        { title: "Dinacharya", body: "A daily routine that adapts to how much energy and sleep you had, so healthy habits survive a hard week." },
        { title: "Stress check-in", body: "A personal log for when you want to name a hard moment. Never a workplace survey." },
        { title: "Character Story", body: "Your day as a friendly story, so you can see how it's going." },
        { title: "Gentle nudges", body: "Soft reminders to drink water, breathe or put the screen down, never pushy." },
        { title: "Arogya Hub", body: "Wellness products and services in one trusted place, paid from your private wallet." },
        { title: "Health sync", body: "Connects Apple Health, Health Connect and Strava. Your wearable data never reaches your employer." },
      ] as Item[],
    },
    {
      id: "privacy-you-can-check",
      title: "Privacy you can check",
      items: [
        { title: "What we never collect", body: "Screenshots, webcam recordings, app or website names, window titles, keystrokes or mouse movements." },
        { title: "Data receipts", body: "A plain receipt every month shows what was used. Raw data is deleted after 90 days." },
        { title: "Glass box", body: "Open the same team totals HR opens. No surprises." },
        { title: "Hidden in a crowd", body: "Teams under 8 are hidden completely and totals are blurred a little, so nobody can be picked out." },
        { title: "Purpose lock", body: "Built so nobody can use it to score or rank one person." },
        { title: "Consent", body: "Every permission is yours to see and take back. Wellbeing scores join team totals only if you say yes." },
      ] as Item[],
    },
  ],
  ctas: ["demo", "waitlist", "therapist"] as CtaKey[],
};

export const forTeams = {
  title: "See overload before it becomes a resignation.",
  lede: "Manastej shows how full every team really is, from calendars and tasks, not surveys, and helps you fix it without watching anyone.",
  items: [
    { title: "See it early", body: "See which teams are full, and how much change each one is absorbing (VUCA), with forecasts up to a year ahead." },
    { title: "Fix it fairly", body: "Fair Assign routes work by real free hours. Load Budgets price meetings in time and money. The Impact Simulator tests a decision before you make it." },
    { title: "Prove it", body: "Load Debt shows what overwork costs in rupees, and a simple rating grades each team from A+ to D." },
    { title: "Care included", body: "Every employee also gets Asha, Mann Ka Dost and Humdard, privately: AI support any hour, a peer listener, a licensed therapist." },
  ] as Item[],
  stat: "Poor mental health costs Indian employers about $14 billion a year, mostly from people working while unwell and people quitting (Deloitte India, 2022).",
  ctas: ["demo"] as CtaKey[],
};

export const therapists = {
  title: "Spend your hours with clients, not with notes.",
  lede: "Become a founding therapist. Your Clinical Ledger writes up every session, and you help shape the Manastej care network.",
  points: [
    "After every session, your Clinical Ledger writes up the notes in English, Hindi, Bengali or Tamil, with key moments marked for you.",
    "Check every line the AI wrote: keep it, change it, or remove it, then sign. You stay in charge.",
    "With your client's consent, see how they slept and felt in the week before each session.",
    "Your client gets a plan between sessions, so progress doesn't stop when the call ends.",
    "Your schedule, clients, earnings and referrals in one place, on web and phone.",
  ],
  ctas: ["therapist"] as CtaKey[],
};

export const individuals = {
  title: "You don't have to carry it alone.",
  lede: "No company plan? Join on your own. Private from day one.",
  items: [
    { title: "Asha", body: "An AI companion, awake at 2 a.m." },
    { title: "Mann Ka Dost", body: "A real person who listens, on a call." },
    { title: "Humdard", body: "Video therapy with a licensed therapist, booked in minutes." },
    { title: "Teju's garden and Tideways", body: "A calm garden, a quick daily check-in and breathing breaks. No streaks to lose." },
  ] as Item[],
  // Own line for /individuals so the homepage `problem.failures[0]` stays untouched.
  ashaNight: "There at 2 a.m. when no therapist is free, and she hands you to a real person when you need one.",
  pricing: "Pay as you go from a wallet. Nothing to your employer.",
  ctas: ["waitlist"] as CtaKey[],
};

export const privacyPage = {
  eyebrow: "Privacy you can check · DPDP · GDPR · EU AI Act",
  title: "Your company sees teams. Never you.",
  sections: [
    { title: "What Manastej looks at", body: "Meeting times and head-counts, task due dates, and hidden work you choose to count." },
    { title: "What we never touch", body: "Screenshots, webcam recordings, app or website names, window titles, keystrokes or mouse movements." },
  ] as Item[],
  whoTitle: "Who sees what",
  whoHead: ["Who", "What they see"],
  who: [
    ["You", "All of it. It's yours."],
    ["Your team lead", "Free hours for their own team. Nothing about your health."],
    ["HR", "Anonymous totals for teams of 8 or more. No names."],
    ["Your therapist", "Your sessions, only if you say yes."],
    ["Your employer", "Never your health, therapy or journal. Not once."],
  ],
  closeItems: [
    { title: "Purpose lock", body: "Built so nobody can use it to score or rank one person." },
    { title: "Consent", body: "Every permission is yours to see and take back. Wellbeing scores join team totals only if you say yes." },
    { title: "Every look is logged", body: "Each time HR opens team numbers it goes in a log, and the system refuses any team under 8." },
  ] as Item[],
  controls: { title: "Your controls", body: "A receipt every month, raw data deleted after 90 days, and any consent withdrawn whenever you like." },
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
