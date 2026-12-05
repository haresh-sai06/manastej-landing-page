import type { SitePage } from "@/content/html";
import { HASH_ANCHOR, HASH_REDIRECT } from "@/lib/routes";

const APPLY_FORM =
  "https://docs.google.com/forms/d/e/1FAIpQLSddfeuRTP1ySn1kEwcXAA-9Ru90sI8d4259yEb43qQ1R-lZKg/viewform?usp=dialog";

/** Wire the ported vanilla site. Returns a cleanup for React unmount / strict mode. */
export function initSite(page: SitePage): () => void {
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

  // Honour leftover #page:Name links from the source HTML.
  if (location.hash.indexOf("#page:") === 0) {
    const name = decodeURIComponent(location.hash.slice(6));
    const dest = HASH_REDIRECT[name] ?? "/";
    if (dest !== location.pathname) {
      location.replace(dest);
      return () => {};
    }
    history.replaceState(null, "", location.pathname);
  } else if (location.hash.length > 1) {
    const id = decodeURIComponent(location.hash.slice(1));
    const dest = HASH_ANCHOR[id];
    if (dest && !dest.startsWith(location.pathname + "#") && dest !== location.pathname) {
      location.replace(dest);
      return () => {};
    }
  }

  document.querySelectorAll<HTMLElement>(".page").forEach((p) => {
    p.classList.toggle("on", p.dataset.page === page);
  });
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
    // Close the drawer after a nav tap.
    on(mob, "click", (e) => {
      const a = (e.target as HTMLElement | null)?.closest("a");
      if (!a) return;
      mob.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
    });
    cleanups.push(() => {
      mob.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
    });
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
    placeInd(tabs);
  });
  const onResize = () => document.querySelectorAll(".page.on .tabs").forEach(placeInd);
  on(window, "resize", onResize);

  const onPointer = (e: Event) => {
    const ev = e as PointerEvent;
    const c = (ev.target as HTMLElement | null)?.closest<HTMLElement>(".cell");
    if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty("--mx", ev.clientX - r.left + "px");
    c.style.setProperty("--my", ev.clientY - r.top + "px");
  };
  on(document, "pointermove", onPointer);

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add("in");
        io.unobserve(en.target);
        if ((en.target as HTMLElement).dataset.count !== undefined) countUp(en.target as HTMLElement);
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
      const sib = parent ? Array.from(parent.children).indexOf(el) : 0;
      if ((el as HTMLElement).matches(".cell,.fnode,.mem,.chip,.ck li,details,.bcard,.ig-card")) {
        (el as HTMLElement).style.setProperty("--dl", Math.min(sib, 8) * 0.06 + "s");
      }
      io.observe(el);
    });
  document.querySelectorAll("[data-count], #capcard").forEach((el) => io.observe(el));
  cleanups.push(() => io.disconnect());

  if (/^https:\/\/(docs\.google\.com\/forms|forms\.gle)\//.test(APPLY_FORM)) {
    document.querySelectorAll<HTMLAnchorElement>("[data-apply]").forEach((a) => {
      a.href = APPLY_FORM;
      a.target = "_blank";
      a.rel = "noopener";
    });
  }

  const en = document.getElementById("energy");
  if (en) {
    on(en, "click", (e) => {
      const b = (e.target as HTMLElement | null)?.closest("button");
      if (!b) return;
      en.querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
    });
  }

  function countUp(el: HTMLElement) {
    const to = Number(el.dataset.count);
    const from = el.dataset.from ? Number(el.dataset.from) : 0;
    let t0: number | null = null;
    const d = 1400;
    if (reduce) {
      el.textContent = String(to);
      return;
    }
    const f = (t: number) => {
      if (t0 === null) t0 = t;
      const k = Math.min(1, (t - t0) / d);
      const ease = 1 - Math.pow(1 - k, 3);
      el.textContent = String(Math.round(from + (to - from) * ease));
      if (k < 1) requestAnimationFrame(f);
    };
    requestAnimationFrame(f);
  }

  const intervals: number[] = [];
  document.querySelectorAll<HTMLElement>(".flow[data-cycle]").forEach((flow) => {
    const nodes = Array.from(flow.querySelectorAll(".fnode"));
    const cap = flow.nextElementSibling;
    const dots =
      cap && cap.classList.contains("flow-cap") ? Array.from(cap.querySelectorAll(".dots i")) : [];
    let i = 0;
    let paused = false;
    const set = (k: number) => {
      nodes.forEach((n, j) => n.classList.toggle("on", j === k));
      dots.forEach((dot, j) => dot.classList.toggle("on", j === k));
    };
    set(0);
    nodes.forEach((n, j) => {
      on(n, "mouseenter", () => {
        paused = true;
        i = j;
        set(j);
      });
      on(n, "mouseleave", () => {
        paused = false;
      });
    });
    if (!reduce) {
      intervals.push(
        window.setInterval(() => {
          if (paused || !flow.offsetParent) return;
          i = (i + 1) % nodes.length;
          set(i);
        }, 2000),
      );
    }
  });
  cleanups.push(() => intervals.forEach(clearInterval));

  onScroll();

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
