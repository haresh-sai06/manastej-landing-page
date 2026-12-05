import { HASH_REDIRECT } from "@/lib/routes";

function laterStore(reduce: boolean) {
  const timers: number[] = [];
  const later = (fn: () => void, t: number) => {
    timers.push(window.setTimeout(fn, reduce ? 0 : t));
  };
  const clear = () => {
    timers.forEach(clearTimeout);
    timers.length = 0;
  };
  return { later, clear };
}

/** Wire the ported vanilla site. Returns a cleanup for React unmount / strict mode. */
export function initSite(page: string): () => void {
  const cleanups: Array<() => void> = [];
  const on = <K extends keyof WindowEventMap>(
    target: Window | Document | Element,
    type: K | string,
    fn: EventListener,
    opts?: AddEventListenerOptions,
  ) => {
    target.addEventListener(type, fn, opts);
    cleanups.push(() => target.removeEventListener(type, fn, opts));
  };

  document.documentElement.classList.add("js");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Honour leftover #page:Name links (e.g. bookmarked from the source HTML).
  if (location.hash.indexOf("#page:") === 0) {
    const name = decodeURIComponent(location.hash.slice(6));
    const dest = HASH_REDIRECT[name];
    if (dest && dest !== location.pathname) {
      location.replace(dest);
      return () => {};
    }
  }

  const pages = Array.from(document.querySelectorAll<HTMLElement>(".page"));
  pages.forEach((p) => p.classList.toggle("on", p.dataset.page === page));
  document.querySelectorAll<HTMLElement>("[data-nav]").forEach((a) => {
    a.classList.toggle("act", a.dataset.nav === page);
  });

  const burger = document.getElementById("burger");
  const mob = document.getElementById("mob");
  if (burger && mob) {
    const toggle = () => {
      const open = mob.classList.toggle("open");
      burger.setAttribute("aria-expanded", String(open));
    };
    on(burger, "click", toggle);
    cleanups.push(() => mob.classList.remove("open"));
  }

  const hdr = document.getElementById("hdr");
  const prog = document.getElementById("prog");
  const onScroll = () => {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    hdr?.classList.toggle("scrolled", y > 8);
    if (prog) prog.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
    document.querySelectorAll<HTMLElement>(".page.on .steps").forEach((s) => {
      const r = s.getBoundingClientRect();
      const rail = s.querySelector<HTMLElement>(".rail");
      if (!rail) return;
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.6 - r.top) / (r.height - 40)));
      rail.style.height = p * (r.height - 40) + "px";
    });
  };
  on(window, "scroll", onScroll, { passive: true });

  function placeInd(tabs: Element) {
    const tabOn = tabs.querySelector<HTMLElement>(".tab.on");
    const ind = tabs.querySelector<HTMLElement>(".tab-ind");
    if (tabOn && ind && tabOn.offsetWidth) {
      ind.style.left = tabOn.offsetLeft + "px";
      ind.style.width = tabOn.offsetWidth + "px";
      ind.style.top = tabOn.offsetTop + "px";
      ind.style.height = tabOn.offsetHeight + "px";
    }
  }
  document.querySelectorAll(".tabs").forEach((tabs) => {
    const click = (e: Event) => {
      const b = (e.target as HTMLElement | null)?.closest<HTMLElement>(".tab");
      if (!b) return;
      const sec = tabs.parentNode as HTMLElement | null;
      tabs.querySelectorAll(".tab").forEach((t) => t.classList.toggle("on", t === b));
      sec?.querySelectorAll(".pane").forEach((p) => p.classList.toggle("on", p.id === b.dataset.pane));
      placeInd(tabs);
    };
    on(tabs, "click", click);
  });
  const onResize = () => document.querySelectorAll(".page.on .tabs").forEach(placeInd);
  on(window, "resize", onResize);
  document.querySelectorAll(".page.on .tabs").forEach(placeInd);

  const pointer = (e: Event) => {
    const ev = e as PointerEvent;
    const c = (ev.target as HTMLElement | null)?.closest<HTMLElement>(".cell");
    if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty("--mx", ev.clientX - r.left + "px");
    c.style.setProperty("--my", ev.clientY - r.top + "px");
  };
  on(document, "pointermove", pointer);

  const io = new IntersectionObserver(
    (es) => {
      es.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          io.unobserve(en.target);
          if ((en.target as HTMLElement).dataset.count !== undefined) countUp(en.target as HTMLElement);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
  );
  document
    .querySelectorAll(
      "section:not(.hero) h2, section:not(.hero) .lead, section:not(.hero) > .wrap > .lbl, .cell, .fnode, .step, .mem, .panel, .dflow, .tbl, details, .ck li, .chip, .band > *, .bcard, .ig-card, .ig-bio, .art-body > *",
    )
    .forEach((el) => {
      el.classList.add("rv");
      const parent = el.parentNode;
      const sib = parent ? Array.prototype.indexOf.call(parent.children, el) : 0;
      if ((el as HTMLElement).matches(".cell,.fnode,.mem,.chip,.ck li,details,.bcard,.ig-card")) {
        (el as HTMLElement).style.setProperty("--dl", Math.min(sib, 8) * 0.06 + "s");
      }
      io.observe(el);
    });
  document.querySelectorAll("[data-count], #capcard").forEach((el) => io.observe(el));
  cleanups.push(() => io.disconnect());

  function countUp(el: HTMLElement) {
    const to = Number(el.dataset.count);
    const from = el.dataset.from ? Number(el.dataset.from) : 0;
    if (reduce) {
      el.textContent = String(to);
      return;
    }
    let t0: number | null = null;
    const d = 1400;
    const f = (t: number) => {
      if (!t0) t0 = t;
      const k = Math.min(1, (t - t0) / d);
      const e = 1 - Math.pow(1 - k, 3);
      el.textContent = String(Math.round(from + (to - from) * e));
      if (k < 1) requestAnimationFrame(f);
    };
    requestAnimationFrame(f);
  }

  const board = document.getElementById("board");
  const thu = document.getElementById("thu");
  const fri = document.getElementById("fri");
  const wkTotal = document.getElementById("wk-total");
  const wkZone = document.getElementById("wk-zone");
  const tA = document.getElementById("tA");
  const tB = document.getElementById("tB");
  const tC = document.getElementById("tC");
  const replay = document.getElementById("replay");
  const week = laterStore(reduce);

  const playWeek = () => {
    if (!board || !thu || !fri || !wkTotal || !wkZone || !tA || !tB || !tC) return;
    week.clear();
    board.querySelectorAll(".req").forEach((r) => r.remove());
    [tA, tB, tC].forEach((t) => t.classList.remove("show"));
    thu.classList.remove("over");
    wkTotal.textContent = "32 h committed of a 40 h limit";
    wkZone.className = "zone z-near";
    wkZone.textContent = "Near the limit";
    const blks = Array.from(board.querySelectorAll<HTMLElement>(".blk"));
    blks.forEach((b) => {
      b.style.transitionDelay = "0s";
    });
    board.classList.add("pre");
    void board.offsetWidth;
    blks.forEach((b, i) => {
      b.style.transitionDelay = reduce ? "0s" : Math.floor(i / 3) * 0.1 + (i % 3) * 0.06 + 0.5 + "s";
    });
    board.classList.remove("pre");
    week.later(() => tC.classList.add("show"), 1500);
    const req = document.createElement("div");
    req.className = "blk req";
    req.style.setProperty("--h", "3");
    req.textContent = "New 3 h";
    week.later(() => {
      req.style.transitionDelay = "0s";
      thu.appendChild(req);
      thu.classList.add("over");
      tA.classList.add("show");
      wkTotal.textContent = "35 h committed, Thursday at 10 h";
      wkZone.className = "zone z-full";
      wkZone.textContent = "Thursday full";
    }, 2800);
    week.later(() => {
      thu.classList.remove("over");
      req.classList.add("ok");
      req.textContent = "Moved";
      fri.appendChild(req);
      tB.classList.add("show");
      wkTotal.textContent = "35 h committed, every day under the limit";
      wkZone.className = "zone z-room";
      wkZone.textContent = "Protected";
    }, 4800);
  };
  if (replay) on(replay, "click", playWeek);
  if (page === "Home") playWeek();
  cleanups.push(() => week.clear());

  const en = document.getElementById("energy");
  if (en) {
    on(en, "click", (e) => {
      const b = (e.target as HTMLElement | null)?.closest("button");
      if (!b) return;
      en.querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
    });
  }

  document.querySelectorAll<HTMLElement>(".flow[data-cycle]").forEach((flow) => {
    const nodes = Array.from(flow.querySelectorAll(".fnode"));
    const cap = flow.nextElementSibling;
    const dots =
      cap && cap.classList.contains("flow-cap") ? Array.from(cap.querySelectorAll(".dots i")) : [];
    let i = 0;
    let paused = false;
    const set = (k: number) => {
      nodes.forEach((n, j) => n.classList.toggle("on", j === k));
      dots.forEach((d, j) => d.classList.toggle("on", j === k));
    };
    set(0);
    nodes.forEach((n, j) => {
      const enter = () => {
        paused = true;
        i = j;
        set(j);
      };
      const leave = () => {
        paused = false;
      };
      n.addEventListener("mouseenter", enter);
      n.addEventListener("mouseleave", leave);
      cleanups.push(() => {
        n.removeEventListener("mouseenter", enter);
        n.removeEventListener("mouseleave", leave);
      });
    });
    if (!reduce) {
      const id = window.setInterval(() => {
        if (paused || !flow.offsetParent) return;
        i = (i + 1) % nodes.length;
        set(i);
      }, 2000);
      cleanups.push(() => clearInterval(id));
    }
  });

  const CAP = 40;
  const START = 22;
  const REQ = 6;
  let hrs = START;
  let hist: number[] = [];
  let busy = false;
  const fEl = document.getElementById("sh-f");
  const hEl = document.getElementById("sh-h");
  const zEl = document.getElementById("sh-z");
  const oEl = document.getElementById("sh-o");
  const steps = Array.from(document.querySelectorAll("#sh-steps li"));
  const addBtn = document.getElementById("sh-add");
  if (fEl && hEl && zEl && oEl && addBtn) {
    const zone = (h: number) => {
      const p = h / CAP;
      return p <= 0.7 ? "room" : p <= 0.85 ? "near" : "full";
    };
    const paint = () => {
      const z = zone(hrs);
      fEl.style.width = (hrs / CAP) * 100 + "%";
      fEl.className = "mfill" + (z === "room" ? "" : " " + z);
      hEl.textContent = String(hrs);
      zEl.className = "zone z-" + z;
      zEl.textContent = z === "room" ? "Room" : z === "near" ? "Near the limit" : "Full";
    };
    const say = (htmlStr: string, cls: string) => {
      oEl.className = "outcome " + (cls || "");
      void oEl.offsetWidth;
      oEl.classList.add("pop");
      oEl.innerHTML = htmlStr;
    };
    const lightSteps = (done: () => void) => {
      steps.forEach((s) => s.classList.remove("on"));
      if (reduce) {
        steps.forEach((s) => s.classList.add("on"));
        done();
        return;
      }
      steps.forEach((s, k) => {
        window.setTimeout(() => {
          s.classList.add("on");
          if (k === 2) done();
        }, k * 420);
      });
    };
    on(addBtn, "click", () => {
      if (busy) return;
      busy = true;
      lightSteps(() => {
        busy = false;
        const next = hrs + REQ;
        const z = zone(next);
        if (z === "room") {
          hist.push(REQ);
          hrs = next;
          paint();
          say("<b>Accepted.</b> You still have " + (CAP * 0.8 - hrs) + " healthy hours left this week.", "");
        } else if (z === "near") {
          hist.push(REQ);
          hrs = next;
          paint();
          say(
            "<b>Accepted, with a heads-up.</b> You are now at " +
              Math.round((hrs / CAP) * 100) +
              "%. Your lead sees you are close to full, but not why.",
            "near",
          );
        } else {
          hist.push(0);
          say(
            "<b>Held, kindly.</b> The asker sees: “This week is full. A teammate has 9 free hours, or this can start Monday.” One tap undoes it.",
            "full",
          );
        }
      });
    });
    const undo = document.getElementById("sh-undo");
    const reset = document.getElementById("sh-reset");
    if (undo)
      on(undo, "click", () => {
        if (!hist.length) {
          say("Nothing to undo yet.", zone(hrs) === "room" ? "" : zone(hrs));
          return;
        }
        hrs -= hist.pop() as number;
        paint();
        say("<b>Undone.</b> Your last answer was reversed with one tap.", zone(hrs) === "room" ? "" : zone(hrs));
      });
    if (reset)
      on(reset, "click", () => {
        hrs = START;
        hist = [];
        paint();
        steps.forEach((s) => s.classList.remove("on"));
        say("Your week has room. Press <b>New request</b> to see what Shield does.", "");
      });
    paint();
  }

  onScroll();

  // Scroll to in-page anchors after paint (e.g. /for-teams#hr-demo).
  if (location.hash && location.hash.indexOf("#page:") !== 0) {
    const id = decodeURIComponent(location.hash.slice(1));
    const target = document.getElementById(id);
    if (target) {
      requestAnimationFrame(() => target.scrollIntoView({ behavior: reduce ? "auto" : "smooth" }));
    }
  }

  return () => {
    cleanups.forEach((fn) => fn());
  };
}
