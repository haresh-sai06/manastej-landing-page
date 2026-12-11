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
  const darks = Array.from(document.querySelectorAll<HTMLElement>(".dark-sec, .band, footer, .bcard.feat"));
  const onScroll = () => {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    hdr?.classList.toggle("scrolled", y > 8);
    if (prog) prog.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
    if (hdr) {
      const line = hdr.offsetHeight * 0.6;
      const dark = darks.some((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= line && r.bottom >= line;
      });
      hdr.classList.toggle("dark", dark);
    }
    document.querySelectorAll<HTMLElement>(".steps").forEach((s) => {
      const r = s.getBoundingClientRect();
      const rail = s.querySelector<HTMLElement>(".rail");
      if (!rail) return;
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.6 - r.top) / (r.height - 40)));
      rail.style.height = p * (r.height - 40) + "px";
      s.querySelectorAll<HTMLElement>(".step").forEach((st) => {
        if (st.getBoundingClientRect().top < window.innerHeight * 0.62) st.classList.add("in");
      });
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
      "section:not(.hero) h2, section:not(.hero) .lead, section:not(.hero) > .wrap > .lbl, .cell, .fnode, .step, .mem, .tbl, details, .ck li, .chip, .band > *, .bcard, .ig-card, .ig-bio, .art-body > *, .roles span, .shot, .redbox, .bars3d",
    )
    .forEach((el) => {
      if (el.closest(".hero")) return;
      const h = el as HTMLElement;
      if (!h.hasAttribute("data-rise")) {
        let kind = "up";
        if (h.matches(".cell, .bcard, .ig-card")) kind = "swing";
        if (h.matches(".mem")) kind = "zoom";
        if (h.matches(".sp > .cell, .bi > *") && h.parentNode) {
          kind = Array.from(h.parentNode.children).indexOf(h) % 2 ? "right" : "left";
        }
        h.setAttribute("data-rise", kind);
      }
      const parent = el.parentNode;
      const sib = parent ? Array.from(parent.children).indexOf(el) : 0;
      if (h.matches(".cell, .fnode, .mem, .chip, .ck li, details, .bcard, .ig-card, .roles span")) {
        h.style.setProperty("--dl", Math.min(sib, 8) * 0.06 + "s");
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

  document.querySelectorAll(".scale").forEach((en) => {
    on(en, "click", (e) => {
      const b = (e.target as HTMLElement | null)?.closest("button");
      if (!b) return;
      en.querySelectorAll("button").forEach((x) => {
        x.classList.toggle("on", x === b);
        x.setAttribute("aria-pressed", String(x === b));
      });
    });
  });

  function countUp(el: HTMLElement) {
    const to = Number(el.dataset.count);
    const hasFrom = el.dataset.from !== undefined && el.dataset.from !== "";
    const from = hasFrom ? Number(el.dataset.from) : to;
    // Markup already shows the final value. Only animate an explicit start
    // (the surveys 12→0). Counting 70 and 80 up from 0 would flash 0–0%.
    if (reduce || !hasFrom || from === to || Number.isNaN(to) || Number.isNaN(from)) {
      el.textContent = String(to);
      return;
    }
    let t0: number | null = null;
    const d = 1400;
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

  // Hero media: frame-sequence video + parallax drift
  const hmedias = Array.from(document.querySelectorAll<HTMLElement>(".hmedia"));
  if (hmedias.length) {
    const save = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    const isPhone = matchMedia("(max-width: 820px)").matches;
    const stages = hmedias.map((m) => {
      let st = m.querySelector<HTMLElement>(".stage");
      if (!st) {
        st = document.createElement("div");
        st.className = "stage";
        while (m.firstChild) st.appendChild(m.firstChild);
        m.appendChild(st);
      }
      return { m, st, px: 0, py: 0 };
    });
    const drift = () => {
      const H = window.innerHeight;
      stages.forEach((s) => {
        const r = s.m.getBoundingClientRect();
        if (r.bottom < 0 || r.top > H) return;
        const p = isPhone
          ? Math.max(-1, Math.min(1, (H / 2 - (r.top + r.height / 2)) / H))
          : Math.max(0, Math.min(1, -r.top / Math.max(1, r.height)));
        const y = isPhone ? p * 18 : p * 60 + s.py * -10;
        const sc = isPhone ? 1.04 : 1 + p * 0.08;
        s.st.style.transform = `translate3d(${s.px * -14}px,${y.toFixed(1)}px,0) scale(${sc.toFixed(3)})`;
      });
    };
    if (!reduce) {
      let q = 0;
      const reqDrift = () => {
        if (!q) {
          q = requestAnimationFrame(() => {
            q = 0;
            drift();
          });
        }
      };
      on(window, "scroll", reqDrift, { passive: true });
      if (!isPhone && matchMedia("(hover: hover)").matches) {
        on(window, "pointermove", (e) => {
          const pe = e as PointerEvent;
          const x = pe.clientX / window.innerWidth - 0.5;
          const y = pe.clientY / window.innerHeight - 0.5;
          stages.forEach((s) => {
            s.px = x;
            s.py = y;
          });
          reqDrift();
        }, { passive: true });
      }
      drift();
    }
    if (!reduce && !save) {
      let cancelled = false;
      const rafIds: number[] = [];
      cleanups.push(() => {
        cancelled = true;
        rafIds.forEach(cancelAnimationFrame);
      });
      hmedias.forEach((m) => {
        if (!m.dataset.frames) return;
        const base =
          m.dataset.frames.replace(/\/$/, "") + (isPhone && m.dataset.phone !== undefined ? "-m/" : "/");
        const n = Number(m.dataset.n);
        const fps = Number(m.dataset.fps) || 8;
        const cv = m.querySelector("canvas");
        const cx = cv?.getContext("2d", { alpha: false });
        if (!cv || !cx || !n) return;
        const imgs: HTMLImageElement[] = new Array(n);
        let ok = 0;
        let pos = 0;
        let dir = 1;
        let last = 0;
        let vis = true;
        const fxRaw = parseFloat(
          getComputedStyle(m).getPropertyValue(isPhone && m.dataset.phone !== undefined ? "--x50" : "--fx"),
        );
        const fx = Number.isNaN(fxRaw) ? 0.5 : fxRaw / 100;
        const size = () => {
          const b = cv.getBoundingClientRect();
          const d = Math.min(window.devicePixelRatio || 1, 2);
          cv.width = Math.round(b.width * d);
          cv.height = Math.round(b.height * d);
          cx.imageSmoothingQuality = "high";
        };
        const put = (im: HTMLImageElement, a: number) => {
          if (!im.naturalWidth) return;
          const cw = cv.width;
          const ch = cv.height;
          const iw = im.naturalWidth;
          const ih = im.naturalHeight;
          const s = Math.max(cw / iw, ch / ih);
          const w = iw * s;
          const h = ih * s;
          cx.globalAlpha = a;
          cx.drawImage(im, (cw - w) * fx, (ch - h) * 0.35, w, h);
        };
        const paint = () => {
          const a = Math.floor(pos);
          const b = Math.min(n - 1, a + 1);
          const f = pos - a;
          put(imgs[a], 1);
          if (f > 0.01) put(imgs[b], f);
          cx.globalAlpha = 1;
        };
        const tick = (t: number) => {
          if (cancelled) return;
          const dt = last ? Math.min(0.1, (t - last) / 1000) : 0;
          last = t;
          if (vis) {
            const ends = Math.sin(Math.PI * Math.max(0, Math.min(1, pos / (n - 1))));
            pos += dir * dt * fps * (0.3 + 0.7 * ends);
            if (pos >= n - 1) {
              pos = n - 1;
              dir = -1;
            } else if (pos <= 0) {
              pos = 0;
              dir = 1;
            }
            paint();
          }
          rafIds.push(requestAnimationFrame(tick));
        };
        for (let k = 0; k < n; k++) {
          const im = new Image();
          im.decoding = "async";
          im.onload = im.onerror = () => {
            if (cancelled) return;
            if (++ok === n) {
              size();
              paint();
              m.classList.add("live");
              rafIds.push(requestAnimationFrame(tick));
            }
          };
          im.src = `${base}f${String(k + 1).padStart(3, "0")}.webp`;
          imgs[k] = im;
        }
        on(window, "resize", () => {
          if (ok === n) {
            size();
            paint();
          }
        });
        if ("IntersectionObserver" in window) {
          const vio = new IntersectionObserver((es) => {
            vis = es[0].isIntersecting;
          });
          vio.observe(m);
          cleanups.push(() => vio.disconnect());
        }
      });
    }
  }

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
