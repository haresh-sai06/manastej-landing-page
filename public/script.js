// Demo requests go to this address.
const DEMO_EMAIL = "founder@manastej.com";

// Content of the detail panels, keyed by the data-open value in the HTML.
// "care" panels lead to the Mental wellness page; the rest lead to a demo.
const DETAILS = {
  problem: {
    title: "What companies miss",
    text: "By the time HR notices burnout, it shows up as sick days or a resignation.",
    list: ["HR tools and wellness tools never talk to each other", "Surveys arrive a quarter too late", "Mentoring, reviews and cover are never counted", "The most reliable people carry double the load", "Nobody can show what wellness spend changed"],
  },
  shield: {
    title: "My Shield",
    text: "Shows your free hours this week and the next three. When you are full, it answers new requests for you, politely and with a reason.",
    list: ["Accept, defer, pass on, or ask your lead", "One tap undoes any answer", "Late asks wait until morning"],
  },
  vuca: {
    title: "VUCA Intelligence",
    text: "Volatility, uncertainty, complexity and ambiguity, scored per team from work patterns. You get a warning when a score jumps, and the step that will calm it down.",
    list: ["Scored per team, never per person", "A specific fix with every score", "No surveys to fill in"],
  },
  capacity: {
    title: "Team Capacity",
    text: "How full every team is against a healthy 70–80% target.",
    list: ["A forecast up to a year ahead", "Suggested task moves", "A hiring case when a team stays full"],
  },
  debt: {
    title: "Load Debt & Budgets",
    text: "Every hour over a healthy limit is logged like money owed and priced in rupees, so the fix gets funded instead of discussed.",
    list: ["Overwork shown team by team", "An hours budget for each team", "A warning before it runs out"],
  },
  talk: {
    title: "Someone to talk to",
    text: "Pick the level that fits the moment, and move up any time.",
    list: [["Mann Ka Dost", "AI companion, any hour"], ["Peer listener", "Trained, on a call"], ["Humdard", "Licensed therapist, by video"]],
    care: true,
  },
  dost: {
    title: "Mann Ka Dost",
    text: "An AI companion for the moment nobody else is awake.",
    list: ["There at any hour", "Safety limits and a calming pause", "A handover to a real person when you need one"],
    care: true,
  },
  listener: {
    title: "A trained peer listener",
    text: "Human to human, on a call. Listeners are trained to hear you, not to fix you.",
    list: ["See who is free right now", "Save the listeners you like", "Move up to a clinician whenever it feels right"],
    care: true,
  },
  humdard: {
    title: "Humdard therapy",
    text: "Video therapy with a licensed psychologist, booked in a few taps. Your employer never sees who used it or why.",
    list: ["Consent before any recording", "A summary after each session", "A Healing Plan with small steps in between"],
    care: true,
  },
  lifekit: {
    title: "Life Kit",
    text: "Learns how you live, flags warning signs early, and rebuilds your day one easy step at a time. A wellness guide, not a diagnosis: it works alongside your doctor.",
    list: ["Real Indian food, or the food you prefer", "10 minutes of prep", "A report for your doctor"],
    care: true,
  },
  garden: {
    title: "Teju’s garden",
    text: "A calm 3D garden you grow by showing up. There are no streaks to lose, and a missed day is never punished.",
    list: ["A cove to breathe", "A place to set a worry down", "A beacon to a listener or therapist"],
    care: true,
  },
};

const OVERVIEW = [
  ["Read the work", "Meeting times, task due dates and the hidden work you choose to count. Never titles or messages."],
  ["Add up the load", "Every person's week against their limit: room, near the limit, or full. VUCA is scored per team."],
  ["Name the fix", "Rebalance these tasks, cut this meeting block, open a hiring case. Priced in rupees."],
  ["Offer care", "Therapy, peer listeners and Mann Ka Dost are in the same app, private to the person."],
];

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const make = (tag, props = {}, ...kids) => {
  const el = Object.assign(document.createElement(tag), props);
  el.append(...kids);
  return el;
};

$("#year").textContent = new Date().getFullYear();

/* Navigation */
const burger = $(".burger");
const menu = $("#menu");
const drop = $(".drop > button");
const setMenu = (open) => { menu.classList.toggle("open", open); burger.setAttribute("aria-expanded", open); };
const setDrop = (open) => drop.setAttribute("aria-expanded", open);
burger.addEventListener("click", () => setMenu(burger.getAttribute("aria-expanded") !== "true"));
drop.addEventListener("click", () => setDrop(drop.getAttribute("aria-expanded") !== "true"));
document.addEventListener("click", (e) => {
  if (!e.target.closest(".drop") || e.target.closest(".drop-panel")) setDrop(false);
  if (!e.target.closest(".nav") || e.target.closest("#menu a, #menu [data-open]")) setMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (drop.getAttribute("aria-expanded") === "true") drop.focus();
  else if (burger.getAttribute("aria-expanded") === "true") { setMenu(false); burger.focus(); }
  setDrop(false);
});

/* Dialogs */
const detail = $("#detail");
const demo = $("#demo");
const body = $("#detail-body");
let timer;

function openDemo() {
  if (detail.open) detail.close();
  demo.showModal();
  $("input", demo).focus();
}

function nextStep(care) {
  if (care && document.body.dataset.page === "individuals") return make("a", { className: "btn", href: "mailto:info@manastej.com?subject=Join%20the%20Manastej%20waitlist", textContent: "Join the waitlist" });
  if (care) return make("a", { className: "btn", href: "individuals.html", textContent: "Explore private care" });
  const b = make("button", { type: "button", className: "btn", textContent: "Book a demo" });
  b.addEventListener("click", openDemo);
  return b;
}

function openDetail(d) {
  const parts = [make("h2", { id: "detail-title", textContent: d.title })];
  if (d.big) parts.push(make("strong", { className: "big", textContent: d.big }));
  parts.push(make("p", { textContent: d.text }));
  if (d.list) {
    parts.push(make("ul", {}, ...d.list.map((row) =>
      Array.isArray(row) ? make("li", {}, row[0], make("b", { textContent: row[1] })) : make("li", { textContent: row }))));
  }
  const next = make("div", { className: "actions" }, nextStep(d.care));
  if (!d.care && document.body.dataset.page !== "for-teams") next.append(make("a", { className: "ghost", href: "for-teams.html", textContent: "More for HR & leaders" }));
  body.replaceChildren(...parts, next);
  detail.showModal();
}

function openOverview() {
  const text = make("p", { className: "step-text" });
  text.setAttribute("aria-live", "polite");
  const tabs = OVERVIEW.map(([name], i) => {
    const b = make("button", { type: "button", textContent: name });
    b.addEventListener("click", () => show(i));
    return b;
  });
  function show(i) {
    clearTimeout(timer);
    text.textContent = OVERVIEW[i][1];
    tabs.forEach((t, n) => {
      t.className = n < i ? "done" : n === i ? "now" : "";
      t.setAttribute("aria-current", n === i ? "step" : "false");
    });
    if (i < OVERVIEW.length - 1) timer = setTimeout(show, 5000, i + 1);
  }
  body.replaceChildren(make("h2", { id: "detail-title", textContent: "From a calendar to a calmer week" }), make("div", { className: "steps" }, ...tabs), text, nextStep());
  show(0);
  detail.showModal();
}
detail.addEventListener("close", () => clearTimeout(timer));

document.addEventListener("click", (e) => {
  const opener = e.target.closest("[data-open]");
  if (opener) {
    const key = opener.dataset.open;
    if (key === "demo") openDemo();
    else if (key === "overview") openOverview();
    else openDetail(DETAILS[key]);
  }
  if (e.target.closest(".close")) e.target.closest("dialog").close();
});

// Close on a click that starts and ends on the backdrop.
$$("dialog").forEach((d) => {
  let downOnBackdrop = false;
  const outside = (e) => {
    const r = d.getBoundingClientRect();
    return e.target === d && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom);
  };
  d.addEventListener("pointerdown", (e) => { downOnBackdrop = outside(e); });
  d.addEventListener("click", (e) => { if (downOnBackdrop && outside(e)) d.close(); });
});

/* Demo form: opens the visitor's email app, so it needs no server. */
$("form", demo).addEventListener("submit", (e) => {
  e.preventDefault();
  const form = e.target;
  const note = $(".form-note", form);
  const fields = [...form.elements].filter((f) => f.name);
  fields.forEach((f) => f.setAttribute("aria-invalid", !f.checkValidity()));
  const bad = fields.find((f) => !f.checkValidity());
  if (bad) {
    const names = { name: "your name", email: "a valid work email", company: "your company" };
    note.textContent = `Add ${names[bad.name]} to continue.`;
    bad.focus();
    return;
  }
  note.textContent = "";
  const d = new FormData(form);
  const lines = [["Name", "name"], ["Email", "email"], ["Company", "company"], ["Role", "role"], ["Team size", "size"], ["Phone", "phone"], ["Preferred date and time", "when"]]
    .filter(([, key]) => d.get(key)).map(([label, key]) => `${label}: ${d.get(key)}`);
  const text = `Hi Manastej team,\r\n\r\nI would like to request a product demo of Manastej.\r\n\r\n${lines.join("\r\n")}\r\n\r\nThank you.`;
  location.href = `mailto:${DEMO_EMAIL}?subject=${encodeURIComponent("Product demo request - Manastej")}&body=${encodeURIComponent(text)}`;
  note.textContent = `Your email app should open with the request ready to send. If it does not, write to ${DEMO_EMAIL}.`;
});

/* Product views: arrow keys move between tabs. */
const tabs = $$("[role=tab]");
function selectTab(tab) {
  tabs.forEach((t) => {
    const on = t === tab;
    t.setAttribute("aria-selected", on);
    t.tabIndex = on ? 0 : -1;
    $("#" + t.getAttribute("aria-controls")).hidden = !on;
  });
  const row = tab.parentElement;
  row.scrollLeft = tab.offsetLeft - row.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2;
}
tabs.forEach((tab, i) => {
  tab.addEventListener("click", () => selectTab(tab));
  tab.addEventListener("keydown", (e) => {
    const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    const next = tabs[(to + tabs.length) % tabs.length];
    selectTab(next);
    next.focus();
  });
});

/* My Shield demo: pick a reply and see what gets sent. */
$$("[data-reply]").forEach((b) => b.addEventListener("click", () => {
  $$("[data-reply]").forEach((x) => x.setAttribute("aria-pressed", x === b));
  $(".reply").textContent = b.dataset.reply;
}));

/* Count the stats up once, when they first scroll into view. */
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const seen = new IntersectionObserver((entries) => entries.forEach(({ isIntersecting, target }) => {
    if (!isIntersecting) return;
    seen.unobserve(target);
    const final = target.textContent;
    const end = parseInt(final, 10);
    const unit = final.replace(/\d+/, "");
    const t0 = performance.now();
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / 900);
      target.textContent = p < 1 ? Math.round(end * (1 - (1 - p) ** 3)) + unit : final;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }), { threshold: 0.6 });
  $$("[data-count]").forEach((el) => seen.observe(el));
}
