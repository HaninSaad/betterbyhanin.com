/* Better by Hanin — interactie
   - begroeting op tijdstip
   - zijbalk inklappen (desktop) en menu (mobiel)
   - filterchips en zoeken op de homepage
   - contactknop rechtsonder
*/
(function () {
  const root = document.documentElement;

  /* Begroeting --------------------------------------------------------- */
  const greet = document.querySelector("[data-greeting]");
  if (greet) {
    const h = new Date().getHours();
    const part = h < 6 ? "Goedenacht" : h < 12 ? "Goedemorgen" : h < 18 ? "Goedemiddag" : "Goedenavond";
    greet.textContent = part + ", welkom bij Better by Hanin.";
  }

  /* Jaartal in footer --------------------------------------------------- */
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });

  /* Zijbalk inklappen (desktop) ---------------------------------------- */
  const KEY = "bbh-sidebar-collapsed";
  const collapseBtn = document.querySelector(".collapse-btn");
  const setCollapsed = (on) => {
    root.classList.toggle("is-collapsed", on);
    if (collapseBtn) {
      collapseBtn.setAttribute("aria-expanded", String(!on));
      collapseBtn.setAttribute("aria-label", on ? "Menu uitklappen" : "Menu inklappen");
    }
  };
  try { setCollapsed(localStorage.getItem(KEY) === "1"); } catch (e) { /* geen opslag */ }
  collapseBtn?.addEventListener("click", () => {
    const on = !root.classList.contains("is-collapsed");
    setCollapsed(on);
    try { localStorage.setItem(KEY, on ? "1" : "0"); } catch (e) { /* geen opslag */ }
  });

  /* Mobiel menu ---------------------------------------------------------- */
  const menuBtn = document.querySelector(".menu-btn");
  const closeBtn = document.querySelector(".menu-close");
  const scrim = document.querySelector(".scrim");
  const openMenu = (open) => {
    root.classList.toggle("is-menu-open", open);
    menuBtn?.setAttribute("aria-expanded", String(open));
    if (scrim) scrim.hidden = !open;
    if (open) document.querySelector(".sidebar .nav__link")?.focus();
  };
  menuBtn?.addEventListener("click", () => openMenu(true));
  closeBtn?.addEventListener("click", () => { openMenu(false); menuBtn?.focus(); });
  scrim?.addEventListener("click", () => openMenu(false));

  /* Contactknop ---------------------------------------------------------- */
  const fabBtn = document.querySelector(".fab__btn");
  const fabPanel = document.querySelector(".fab__panel");
  const toggleFab = (open) => {
    if (!fabBtn || !fabPanel) return;
    fabPanel.hidden = !open;
    fabBtn.setAttribute("aria-expanded", String(open));
    fabBtn.setAttribute("aria-label", open ? "Contact sluiten" : "Contact met Hanin");
    fabBtn.querySelector("use")?.setAttribute("href", open ? "assets/icons.svg#close" : "assets/icons.svg#message");
  };
  fabBtn?.addEventListener("click", () => toggleFab(fabPanel.hidden));
  document.addEventListener("click", (e) => {
    if (fabPanel && !fabPanel.hidden && !e.target.closest(".fab")) toggleFab(false);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (root.classList.contains("is-menu-open")) { openMenu(false); menuBtn?.focus(); }
    if (fabPanel && !fabPanel.hidden) { toggleFab(false); fabBtn.focus(); }
  });

  /* Nieuwsbrief ---------------------------------------------------------
     Zet hier het aanmeldadres van de nieuwsbriefdienst (bijv. Formspree,
     MailerLite of Brevo). Zolang dit leeg is, opent de aanmelding een
     e-mail naar Hanin met naam en e-mailadres. */
  const NEWSLETTER_ENDPOINT = "";

  document.querySelectorAll("[data-newsletter]").forEach((form) => {
    const email = form.querySelector('input[type="email"]');
    const name = form.querySelector('input[name="naam"]');
    const status = form.querySelector(".nb-status");
    const button = form.querySelector('button[type="submit"]');
    const say = (msg, isError) => {
      status.textContent = msg;
      status.classList.toggle("is-error", !!isError);
    };

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const value = email.value.trim();
      if (!value || !email.checkValidity()) {
        say("Vul een geldig e-mailadres in, bijvoorbeeld naam@bedrijf.nl.", true);
        email.setAttribute("aria-invalid", "true");
        email.focus();
        return;
      }
      email.removeAttribute("aria-invalid");

      if (!NEWSLETTER_ENDPOINT) {
        const body = "Ik meld me graag aan voor de nieuwsbrief.\n\nNaam: " + (name.value.trim() || "-") + "\nE-mailadres: " + value;
        window.location.href = "mailto:info@betterbyhanin.com?subject=" + encodeURIComponent("Aanmelden nieuwsbrief") + "&body=" + encodeURIComponent(body);
        say("Je mailprogramma opent met je aanmelding. Verstuur de mail, dan zet Hanin je op de lijst.");
        return;
      }

      button.disabled = true;
      say("Bezig met aanmelden…");
      try {
        const res = await fetch(NEWSLETTER_ENDPOINT, {
          method: "POST",
          headers: { Accept: "application/json" },
          body: new FormData(form),
        });
        if (!res.ok) throw new Error(String(res.status));
        form.reset();
        say("Aangemeld. Check je inbox voor de bevestiging.");
      } catch (err) {
        say("Aanmelden lukte niet. Probeer het later opnieuw of mail naar info@betterbyhanin.com.", true);
      } finally {
        button.disabled = false;
      }
    });
  });

  /* Filteren en zoeken (homepage) -------------------------------------- */
  const grid = document.querySelector("[data-grid]");
  if (!grid) return;

  const cards = [...grid.querySelectorAll(".card")];
  const chips = [...document.querySelectorAll(".chip")];
  const form = document.querySelector(".search");
  const input = document.querySelector(".search__input");
  const empty = document.querySelector("[data-empty]");
  const emptyTerm = document.querySelector("[data-empty-term]");
  const status = document.querySelector("[data-status]");

  let filter = "alles";
  let term = "";

  const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

  const apply = () => {
    const q = norm(term.trim());
    let shown = 0;
    cards.forEach((card) => {
      const topics = (card.dataset.topics || "").split(" ");
      const matchFilter = filter === "alles" || topics.includes(filter);
      const haystack = norm(card.textContent + " " + (card.dataset.keywords || ""));
      const matchTerm = !q || q.split(/\s+/).every((w) => haystack.includes(w));
      const show = matchFilter && matchTerm;
      card.hidden = !show;
      if (show) shown++;
    });
    if (empty) {
      empty.hidden = shown > 0;
      if (emptyTerm) emptyTerm.textContent = term.trim() || "dit filter";
    }
    if (status) status.textContent = shown + (shown === 1 ? " onderwerp" : " onderwerpen") + " gevonden";
  };

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      filter = chip.dataset.filter;
      chips.forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
      apply();
    });
  });

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    term = input.value;
    apply();
    grid.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  input?.addEventListener("input", () => {
    term = input.value;
    apply();
  });

  document.querySelector("[data-reset]")?.addEventListener("click", () => {
    term = "";
    if (input) input.value = "";
    filter = "alles";
    chips.forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.filter === "alles")));
    apply();
    input?.focus();
  });
})();
