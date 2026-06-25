/* ============================================================
   Kawka — Między Innymi · interactions
   ============================================================ */
(function () {
  "use strict";

  const $  = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  /* ---------- Year ---------- */
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Sticky nav shadow ---------- */
  const nav = $("#nav");
  const onScroll = () => {
    if (!nav) return;
    nav.classList.toggle("is-stuck", window.scrollY > 8);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Mobile menu ---------- */
  const toggle = $("#nav-toggle");
  const links  = $("#nav-links");
  if (toggle && links) {
    const close = () => {
      links.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Otwórz menu");
    };
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Zamknij menu" : "Otwórz menu");
    });
    links.addEventListener("click", (e) => {
      if (e.target.closest("a")) close();
    });
    window.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
  }

  /* ---------- Reveal on scroll ---------- */
  const revealEls = $$(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // tiny stagger for siblings entering together
          entry.target.style.transitionDelay = Math.min(i * 60, 240) + "ms";
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-in"));
  }

  /* ---------- Menu filter ---------- */
  const filters = $("#menu-filters");
  const cards = $$(".mcard");
  if (filters && cards.length) {
    filters.addEventListener("click", (e) => {
      const btn = e.target.closest(".chip");
      if (!btn) return;
      const filter = btn.dataset.filter;
      $$(".chip", filters).forEach((c) => c.classList.toggle("is-active", c === btn));
      cards.forEach((card) => {
        const show = filter === "all" || card.dataset.cat === filter;
        card.classList.toggle("is-hidden", !show);
      });
    });
  }

  /* ---------- Open / closed status ----------
     Hours: Mon–Sat 09:00–19:00, Sun 13:00–19:00 (cafe local time)
  ------------------------------------------------------------ */
  const HOURS = {
    0: [13, 19], // Sunday
    1: [9, 19],
    2: [9, 19],
    3: [9, 19],
    4: [9, 19],
    5: [9, 19],
    6: [9, 19],
  };

  function cafeNow() {
    // Anchor to Europe/Warsaw so the badge is correct for visitors anywhere.
    try {
      const parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Europe/Warsaw",
        weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false,
      }).formatToParts(new Date());
      const map = {};
      parts.forEach((p) => (map[p.type] = p.value));
      const dayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      const day = dayMap[map.weekday];
      const hour = parseInt(map.hour, 10);
      const minute = parseInt(map.minute, 10);
      if (day !== undefined && !isNaN(hour)) return { day, hour, minute };
    } catch (_) { /* fall through */ }
    const d = new Date();
    return { day: d.getDay(), hour: d.getHours(), minute: d.getMinutes() };
  }

  function fmt(h) { return String(h).padStart(2, "0") + ":00"; }

  function computeStatus() {
    const { day, hour, minute } = cafeNow();
    const [open, close] = HOURS[day];
    const mins = hour * 60 + minute;
    const isOpen = mins >= open * 60 && mins < close * 60;

    let label;
    if (isOpen) {
      const closingSoon = close * 60 - mins <= 60;
      label = closingSoon ? `Otwarte · zamykamy o ${fmt(close)}` : `Teraz otwarte · do ${fmt(close)}`;
    } else {
      // find next opening
      let nextDay = day, guard = 0;
      const nowMins = mins;
      if (nowMins < open * 60) {
        label = `Zamknięte · otwieramy o ${fmt(open)}`;
      } else {
        do { nextDay = (nextDay + 1) % 7; guard++; } while (guard < 8 && !HOURS[nextDay]);
        const names = ["w niedzielę", "w poniedziałek", "we wtorek", "w środę", "w czwartek", "w piątek", "w sobotę"];
        const tomorrow = (day + 1) % 7;
        const when = nextDay === tomorrow ? "jutro" : names[nextDay];
        label = `Zamknięte · otwieramy ${when} o ${fmt(HOURS[nextDay][0])}`;
      }
    }
    return { isOpen, label, day };
  }

  function paintStatus() {
    const { isOpen, label, day } = computeStatus();

    ["#open-status", "#open-status-2"].forEach((sel) => {
      const el = $(sel);
      if (el) el.textContent = label;
    });
    $$(".dot").forEach((d) => d.classList.toggle("is-closed", !isOpen));

    // highlight today's row
    const todayRow = $(`#hours li[data-day="${day}"]`);
    $$("#hours li").forEach((li) => li.classList.remove("is-today"));
    if (todayRow) todayRow.classList.add("is-today");
  }

  paintStatus();
  // refresh on the minute so a "closing soon" / open flip stays honest
  setInterval(paintStatus, 60 * 1000);
})();
