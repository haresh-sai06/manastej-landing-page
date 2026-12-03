// Copy comes from Daliya's "Manastej website copy final.pdf" (Dec 3, 2026).
// Structure (slots, counts, section order) is unchanged from main: only the strings differ.
// Subpage copy and layout remain unchanged.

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
  title: "Burnout is a workload problem. Manastej fixes the workload.",
  sub: "Manastej sees how full every team is, protects each person's week, and gives everyone private care their company never sees.",
  body: "No surveys. No screen tracking. No names in team reports.",
  quote: "We measure the work, never the person.",
  tagline: "We fix the work, then we look after the person.",
  pillars: ["Asha", "Mann Ka Dost", "Humdard", "Dinacharya"],
  steps: ["See the real week", "Protect people automatically", "Show what overload costs", "Care, built in"],
  ctaPrimary: "See how it works",
  ctaSecondary: "Book a demo",
};

export const problem = {
  label: "The problem",
  title: "Paying for overwork, calling it wellness.",
  body: "Meditation apps and webinars don't fix burnout—the cause is too much work arriving with nobody counting.",
  stats: [
    { label: "Gallup, 2026", value: "US$10T", note: "a year in lost productivity (~9% of global GDP)." },
    { label: "WHO and ILO", value: "12B", note: "working days a year lost to depression & anxiety." },
    { label: "Deloitte India, 2022", value: "US$14B", note: "a year poor mental health costs Indian employers." },
    { label: "Surveys needed", value: "None", note: "We read workload patterns, never surveys." },
  ],
  failuresLabel: "Nobody sees the week until someone breaks.",
  failures: [
    { who: "Accounts & finance", title: "52-hour weeks, unseen.", body: "Month-end close, duplicate audit requests, sixty unapproved invoices, and 11 p.m. messages because the day is gone by noon." },
    { who: "Contact centres", title: "Call after call, no gap.", body: "Back-to-back calls with no breather, then a shift changed with a day's notice." },
    { who: "Engineering", title: "Four sprint changes.", body: "Work arrives faster than anyone can carry it, and the first anyone hears of it is the resignation letter." },
  ],
};

export const about = {
  label: "01 / The app",
  title: "Your work protected. Your mind looked after. In your pocket.",
  body: "The phone app does two jobs. It protects your working week, and it gives you a private space to feel better, with care when you need it. Everything personal in it belongs to you alone.",
  audiences: [
    { k: "Work", title: "My Shield and Work Vitals", body: "Your free hours, Shield alerts with one-tap Undo, and your own work rhythm over time." },
    { k: "Garden", title: "Your Mindscape", body: "A calm 3D garden you grow with Teju. Showing up makes it grow; how you answer never scores you." },
    { k: "Voyage", title: "Tideways", body: "Short voyages with Teju: a cove to breathe, a place to set a worry down, a beacon to a listener or therapist." },
  ],
};

export const features = {
  label: "02 / What you get",
  title: "One product. Each person sees what their role needs.",
  body: "Available on the web for everyone, and on the phone for employees.",
  items: [
    { tag: "01 / Employees", title: "My Shield", body: "Shows your real week and answers requests for you when you are full, with a polite reply. One tap undoes any answer.", note: "Focus protects blocks of time to think, and shows how broken up your day is." },
    { tag: "02 / Employees", title: "My Data", body: "A monthly receipt of exactly what was collected about you, and what HR sees about your team.", note: "Every person can see what we hold about them, every month." },
    { tag: "03 / Team leads", title: "Fair Assign", body: "Suggests who should take new work: someone with real room, so the same people are not always loaded.", note: "Work board warns you before you give work to someone who is already full." },
    { tag: "04 / HR", title: "Weekly decisions", body: "Each week opens with the few decisions that matter: which team, how many hours, what to do.", note: "Departments on one page, compared with their own normal, not with each other." },
    { tag: "05 / Leaders & CFO", title: "Load Debt", body: "Overwork booked as debt the team has to repay with recovery time.", note: "Burnout balance sheet shows what overload is costing this year, in rupees, team by team." },
    { tag: "06 / Leaders & CFO", title: "Decision costs", body: "Prices a new project, a moved deadline or a re-org before it is approved.", note: "So the fix gets funded, not just discussed." },
  ],
};

export const orgs = {
  label: "03 / How we solved it",
  title: "We fix the work,",
  subtitle: "then we look after the person.",
  body: "Private therapy, peer listeners and daily tools—paid by the company, never seen by it.",
  items: [
    { tag: "01 / Outcome", title: "See the real week", body: "Manastej shows how full every person and team truly is, counting the work nobody usually counts: reviews, approvals, calls, cover and late-night messages. In every department, not just the ones with project tools." },
    { tag: "02 / Outcome", title: "Protect people automatically", body: "When someone is already full, new work is held, redirected or rescheduled, and the person who asked is told kindly, with a reason. Nothing happens that the person cannot undo." },
    { tag: "03 / Outcome", title: "Show what overload costs", body: "Leaders see, in rupees, what overwork is costing and what each change of plan will cost before it is made. So the fix gets funded, not just discussed." },
    { tag: "04 / Care, built in", title: "Private care included", body: "When work is hard anyway, every employee has private therapy, peer listeners and daily tools. Their company pays and never sees a word of it." },
  ],
  causes: ["Too much work", "Late-night asks", "Clashing deadlines", "Growing project scope"],
};

export const privacy = {
  label: "04 / Privacy",
  title: "We measure the work, never the person.",
  body: "Manastej counts the work so there is less of it on people who are already full. We never see what anyone writes or says.",
  items: [
    { title: "No surveillance, ever", body: "No screenshots, keystrokes, webcam or app tracking. No message text, meeting titles, documents, amounts or call recordings." },
    { title: "Team totals only", body: "Team reports show totals only, never names, and small teams stay hidden." },
    { title: "Care stays private", body: "Health data, therapy and journals never reach the employer." },
    { title: "Monthly data receipt", body: "Every person can see what we hold about them, every month." },
  ],
};

export const tech = {
  label: "05 / Care",
  title: "Private care for the hard weeks.",
  body: "",
  items: [
    { title: "Humdard", body: "Video therapy with licensed therapists. Find a specialist, book a video session, and your therapist's summary comes to you." },
    { title: "Mann Ka Dost & Asha", body: "Trained peer listeners on a call, and Asha, an AI companion for 2 a.m., who hands you to a person when you need one." },
    { title: "Dinacharya & Daily Tracker", body: "A daily routine and a short check of energy, sleep and mood, just for you." },
    { title: "Teju's garden", body: "A calm space on web and phone that never punishes a missed day." },
    { title: "Sadhana & Journal", body: "Guided breathing, grounding and calming practices, plus a private place for your thoughts and reflections." },
  ],
};

export const audience = {
  label: "06 / Who it's for",
  title: "Who it's for.",
  body: "Manastej connects to the tools each department already uses. No new software to learn.",
  items: [
    { title: "For individuals", body: "Private care on web and phone: therapy, peer listeners, Asha at 2 a.m., and daily tools. Available on Android and iPhone.", cta: "waitlist" as const },
    { title: "For therapists", body: "The same app has their own space: sessions, schedules, clients and earnings, so care happens in one place.", cta: "therapist" as const },
    { title: "For HR and leaders", body: "See how full every team is, protect people automatically, and see what overload costs in rupees.", cta: "demo" as const },
  ],
};

export const join = {
  label: "07 / Book a demo",
  title: "See your teams' real week.",
  body: "In a demo we will show you the decisions your first week would bring.",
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
    title: "Manastej | Burnout is a workload problem. Manastej fixes the workload.",
    description:
      "Manastej sees how much work every team is really carrying, protects each person's week, shows leaders what overload is costing, and gives every employee private care.",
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
  label: "Your Mindscape",
  title: "Showing up makes it",
  em: "grow.",
  body: "How you answer never scores you. Miss a day and you lose nothing — a calm space on web and phone.",
};

export const faq = {
  label: "Questions",
  title: "Questions",
  items: [
    { q: "Isn't this just surveillance with a nicer name?", a: "No. Monitoring tools watch people to make them work more. Manastej counts the work to make sure there is less of it on people who are already full. We never see what anyone writes or says, managers never see why someone is busy, and every employee can check what we hold." },
    { q: "Is it a monitoring tool?", a: "No. No screenshots, no keystrokes, no message or meeting content." },
    { q: "Who sees my data?", a: "You see everything about you. Your lead sees only how much free time you have. HR sees team totals, never names." },
    { q: "Do employees need to fill in surveys?", a: "No. There are no surveys." },
    { q: "Which tools does it work with?", a: "The ones your teams already use for meetings, chat, tasks, HR, accounts, contact centres and sales." },
    { q: "Can the Shield say no without me?", a: "Only by the rules you set, and you can undo any answer." },
    { q: "Is it free for employees?", a: "Yes, when their company provides it. Individuals can also join on their own." },
    { q: "What does it cost?", a: "A simple price per person per month. Book a demo for a quote." },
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
