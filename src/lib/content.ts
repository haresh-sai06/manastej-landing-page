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
  quote: "Care that stays private.",
  tagline: "Built for people first. Your journal, chats and therapy stay yours.",
  pillars: ["Asha", "Mann Ka Dost", "Humdard", "Dinacharya"],
  steps: ["See it early", "Fix it fairly", "Prove it", "Care included"],
  ctaPrimary: "See how it works",
  ctaSecondary: "Book a demo",
};

export const problem = {
  label: "The problem",
  title: "The wellness budget is spent. People still leave.",
  body: "Webinars, apps and team-building days try to fix the person. The overload is in the calendar, and it costs real money.",
  stats: [
    { label: "Poor mental health costs Indian employers about", value: "$14 billion", note: "a year (Deloitte India, 2022). Mostly people working while unwell, and people leaving." },
    { label: "Smallest team anyone can see", value: "8+", note: "Smaller teams stay hidden, and names are never shown." },
    { label: "Surveys needed", value: "None", note: "We read calendars and tasks, not surveys." },
    { label: "Raw data is deleted after", value: "90 days", note: "A monthly receipt shows what we used." },
  ],
  failuresLabel: "For you, your therapist, your team",
  failures: [
    { who: "For individuals", title: "Someone to talk to, any hour.", body: "Asha (AI companion), Mann Ka Dost (peer listeners) and Humdard (video therapy)." },
    { who: "For therapists", title: "Less paperwork.", body: "A clearer picture between sessions. Become a therapist and help shape the Manastej care network." },
    { who: "For HR and leaders", title: "See it early", body: "Change-pressure warnings, capacity forecasts and a Monday rebalance." },
  ],
};

export const about = {
  label: "01 / The app",
  title: "Private care, web and phone",
  body: "Private care on the web and the phone. The garden is on both.",
  audiences: [
    { k: "Garden", title: "Your own garden", body: "Teju, your garden companion, waves, waters the plants and rests. Tap the pond and it ripples." },
    { k: "Check-in", title: "Check in by touch", body: "Slide the arcs to log mood, energy and sleep. It takes seconds." },
    { k: "Voyage", title: "Tideways", body: "Sail with Teju: a cove to breathe, a place to set a worry down, or a beacon to a listener or therapist." },
  ],
};

export const features = {
  label: "02 / Features",
  title: "Two apps. One engine.",
  body: "Calmer work and private care, on the web and the phone. One engine for both.",
  items: [
    { tag: "01 / Fix the work", title: "Honest Deadlines", body: "The earliest date your team can really deliver, and what rushing would cost.", note: "What rushing would force, shown before you promise the date." },
    { tag: "02 / Your day", title: "Dinacharya", body: "A daily routine that bends to your energy and sleep.", note: "The Life Kit is free, so a hard week doesn't wipe the habit you built." },
    { tag: "03 / Someone to talk to", title: "Mann Ka Dost", body: "Trained peer listeners on a call, human to human.", note: "If you need more help, they connect you to a therapist." },
    { tag: "04 / Protect your time", title: "Private burnout radar", body: "Warns only you when exhaustion is building.", note: "The nudge goes to you only. Never your manager or HR." },
    { tag: "05 / Care when it's hard", title: "Clinical Ledger", body: "AI writes the notes. The therapist checks every line and signs.", note: "Notes in English, Hindi, Bengali and Tamil." },
    { tag: "06 / A calm space, web and phone", title: "Teju's garden", body: "A calm 3D garden that never punishes a missed day.", note: "Miss a day and you lose nothing. No countdowns, no guilt." },
  ],
};

export const orgs = {
  label: "03 / Shield",
  title: "Measure the work,",
  subtitle: "not the person.",
  body: "HR and leads see how full each team is. Load Budgets price meetings in hours and rupees.",
  items: [
    { tag: "01 / Shield", title: "My Shield", body: "See the real week, hidden work included. It drafts accept, later, or pass to someone with time. One tap undoes it." },
    { tag: "02 / Shield", title: "Pushback Copilot", body: "One tap writes the polite reply." },
    { tag: "03 / Shield", title: "For team leads", body: "Fair Assign gives work to people with free hours. The Impact Simulator tests a decision first." },
    { tag: "04 / Shield", title: "For HR", body: "A simple score for how unpredictable and complex each team's work is, from work patterns, not surveys." },
  ],
  causes: ["Too much work", "Late-night asks", "Clashing deadlines", "Growing project scope"],
};

export const privacy = {
  label: "04 / Privacy",
  title: "Your privacy comes first.",
  body: "We never take screenshots, webcam recordings, keystrokes or app tracking.",
  items: [
    { title: "What we never collect", body: "Screenshots, webcam recordings, app or website names, window titles, keystrokes or mouse movements." },
    { title: "Data receipts", body: "A receipt every month. Raw data is deleted after 90 days." },
    { title: "Your journal stays yours", body: "Therapy, chats, tracker and journal stay yours." },
    { title: "You can take it back", body: "See every permission, and take any of them back." },
  ],
};

export const tech = {
  label: "05 / Care",
  title: "Support for every hard moment",
  body: "",
  items: [
    { title: "Asha", body: "Our AI companion, there at 2 a.m. She hands you to a real person when you need one." },
    { title: "Mann Ka Dost", body: "Trained peer listeners on a call. Human to human, when one is free." },
    { title: "Humdard", body: "Video therapy with a licensed therapist. They sign the Clinical Ledger. A healing plan covers the time until the next session." },
    { title: "Dinacharya", body: "A daily routine that bends to your energy and sleep, so a hard week doesn't wipe the habit." },
    { title: "Daily Tracker", body: "A short log of energy, sleep, stress recovery, focus and mood. Plain-language insights, just for you." },
  ],
};

export const audience = {
  label: "06 / Who it's for",
  title: "Who it's for.",
  body: "Employees, HR, and therapists.",
  items: [
    { title: "For individuals", body: "Asha the AI companion, peer listeners and video therapy. Private.", cta: "waitlist" as const },
    { title: "For therapists", body: "You check every note, then sign.", cta: "therapist" as const },
    { title: "For HR and leaders", body: "See how full the teams are, and test a decision first.", cta: "demo" as const },
  ],
};

export const join = {
  label: "07 / Book a demo",
  title: "Talk to us. See it live.",
  body: "Bring your questions. We'll show you how it works for your team, your clients or yourself.",
  cta: "Book a demo",
  closing: "Two apps. One engine.",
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
  waitlist: { label: "See private care", href: `mailto:${contactEmail}?subject=${encodeURIComponent("Private care")}` },
  therapist: { label: "Become a therapist", href: `mailto:${contactEmail}?subject=${encodeURIComponent("Manastej therapist")}` },
};
export type CtaKey = keyof typeof ctas;
/** Subpages keep the previous labels. Homepage sections read `ctas`. */
export const subpageCtas: Record<CtaKey, { label: string; href: string }> = {
  demo: { label: "Book a demo", href: `mailto:${contactEmail}?subject=${encodeURIComponent("Manastej demo request")}` },
  waitlist: { label: "Join the waitlist", href: `mailto:${contactEmail}?subject=${encodeURIComponent("Join the waitlist")}` },
  therapist: { label: "Become a founding therapist", href: `mailto:${contactEmail}?subject=${encodeURIComponent("Become a founding therapist")}` },
};
export const seo = {
  home: {
    title: "Manastej | Care and calmer work for every person",
    description:
      "Burnout starts in the calendar. Manastej helps people say no to too much work, and keeps care private.",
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
      "An AI companion any hour, a peer listener on a call, video therapy with a licensed therapist, and your own daily plan. Private, pay as you go.",
  },
  privacy: {
    title: "Privacy at Manastej | Your Data Stays Yours",
    description:
      "No surveys, no screen tracking, anonymous team totals only, and 90-day deletion.",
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
      title: "For employees: your week, defended",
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
      title: "For individuals: private care when it's hard",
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
      title: "A calm space, web and phone",
      items: [
        { title: "Teju's garden", body: "A little 3D garden you can turn and touch. Tap the pond for ripples and Teju waves, hops and waters the plants." },
        { title: "Keepsakes, not streaks", body: "Check in and your garden grows: blossoms, lanterns, pond stones. Miss a day and nothing is lost." },
        { title: "Daily tracker", body: "A 30-second log of energy, sleep, stress recovery, focus and mood. AI turns it into plain-language insights, just for you." },
        { title: "Tideways voyages", body: "A calm voyage with Teju: somewhere to breathe, somewhere to set a worry down, and a beacon to a listener or therapist." },
        { title: "Sadhana Sanctuary", body: "Calm spaces for breathing, grounding and meditation, in 3 to 10 minutes." },
        { title: "Two apps, one engine", body: "The web app and the phone share one engine. Teju's garden and private care are on both, and both show the same numbers." },
      ] as Item[],
    },
    {
      id: "stay-well-every-day",
      title: "Stay well every day",
      items: [
        { title: "Dinacharya", body: "Your Life Kit for the day: tell it how your day really goes and get a simple plan for meals, a walk and bedtime." },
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

// Moved off the homepage. Same facts as the old `checks` block: purpose lock, consent, the access log, and who sees what.
export const forTeamsChecks = {
  label: "Privacy you can check",
  title: "Privacy you can",
  em: "check.",
  items: [
    { title: "Purpose lock", body: "Built so nobody can score or rank one person." },
    { title: "Consent", body: "See every permission, and take any of them back. Wellbeing numbers join team totals only if you say yes." },
    { title: "Every look is logged", body: "Teams under 8 people stay hidden and totals are blurred a little, so nobody can be picked out. Every time HR looks at team numbers, it's logged." },
    { title: "What we look at", body: "Meeting times and head-counts, task due dates, and hidden work you choose to count." },
    { title: "Glass box", body: "Open the same team totals HR opens. No surprises." },
  ] as Item[],
  whoTitle: "Who sees what",
  whoHead: ["Who", "What they see"],
  who: [
    ["You (any role)", "Everything about you."],
    ["Team leads", "Free hours for their own team only. Nothing about your health."],
    ["HR", "Anonymous totals for teams of 8 or more. Wellbeing numbers only with your consent."],
    ["Therapists", "Sessions only with your consent."],
    ["Everyone else", "Never your health data, therapy or journal."],
  ],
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
  lede: "Made for you. Join on your own, pay as you go, and keep it all private.",
  items: [
    { title: "Asha", body: "An AI companion, awake at 2 a.m." },
    { title: "Mann Ka Dost", body: "A trained peer listener, matched to you, on a call. Human to human." },
    { title: "Humdard", body: "Video therapy with a licensed therapist, and a Healing Plan to follow between sessions." },
    { title: "Teju's garden and Tideways", body: "A calm garden, a daily tracker, a free Life Kit plan for your day and breathing breaks. No streaks to lose." },
  ] as Item[],
  // Own line for /individuals so the homepage `problem.failures[0]` stays untouched.
  ashaNight: "There at 2 a.m. when no therapist is free, and she hands you to a real person when you need one.",
  pricing: "Pay as you go from a wallet, and see every receipt.",
  ctas: ["waitlist"] as CtaKey[],
  life: {
    label: "For you",
    title: "A routine, a closer look, and your story.",
    items: [
      { title: "Dinacharya", body: "The Life Kit is a free daily routine that bends to your energy and sleep, so a hard week doesn't wipe the habit." },
      { title: "Deep Insights", body: "A closer look at your own mood, energy, sleep and stress recovery, by day, week and month, with a plain read of what you could try next. It opens once you have logged your first Daily Tracker entry." },
      { title: "Life Story", body: "The Character Story tells your day back as a friendly animated story: calm, energised or low. On a low day, a gentle nudge of support." },
    ] as Item[],
  },
};

export const privacyPage = {
  eyebrow: "Privacy you can check",
  title: "Your data stays yours.",
  sections: [
    { title: "What Manastej looks at", body: "Your tracker stays yours, your journal stays yours, your chats stay yours, and your therapy stays yours." },
    { title: "What we never touch", body: "Screenshots, webcam recordings, app or website names, window titles, keystrokes or mouse movements." },
  ] as Item[],
  whoTitle: "Who sees what",
  whoHead: ["Who", "What they see"],
  who: forTeamsChecks.who,
  controls: { title: "Your controls", body: "A receipt every month, raw data deleted after 90 days, and any consent withdrawn whenever you like." },
  // Right column beside the illustrative receipt. Facts already on the page; labels name the two halves.
  receiptAside: [
    {
      title: "What a monthly receipt shows",
      body: "A plain receipt every month shows what was used.",
      points: [
        { label: "What was used", body: "Meeting times and head-counts, task due dates, and hidden work you choose to count." },
        { label: "What was not collected", body: "Screenshots, webcam recordings, app or website names, window titles, keystrokes or mouse movements." },
      ],
    },
    {
      title: "Your controls",
      body: "See every permission, and take any of them back. A receipt every month, raw data deleted after 90 days, and any consent withdrawn whenever you like.",
      points: [],
    },
  ],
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

export const faq = {
  label: "Questions",
  title: "Questions",
  items: [
    { q: "Is Manastej a monitoring tool?", a: "No. We never take screenshots. We see when a meeting is and how many people are in it, not the title or notes. Team totals never include names." },
    { q: "Who can see my data?", a: "You see everything about you. Team leads see only free hours for their own team. HR sees only anonymous totals for teams of 8 or more, and wellbeing numbers only with your consent. Therapists see sessions only with your consent. Nobody else ever sees your health data, therapy or journal." },
    { q: "Is it free?", a: "Yes, when a company offers Manastej, the company pays. You can also join on your own and pay as you go." },
    { q: "What does it cost?", a: "Companies pay a simple price per person, per month. Book a demo for a quote." },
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
