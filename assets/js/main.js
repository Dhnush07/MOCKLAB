/* ═══════════════════════════════════════════════════════════════
   THE MOCK LAB — JavaScript
   Features: Navbar scroll, mobile menu, tabs, scroll reveal,
             WhatsApp form submission, contact form, year update
════════════════════════════════════════════════════════════════ */

/* ────────────────────────────────────────────────────────────
   ⚙️  CONFIGURATION — Live Contact & Social Details
──────────────────────────────────────────────────────────── */
const CONFIG = {
  // Primary WhatsApp number (country code + number, NO spaces, NO '+')
  whatsappNumber: "918431436015",
  whatsappDisplay: "+91 84314 36015",

  // Secondary contact number
  secondaryNumber: "919008805396",
  secondaryDisplay: "+91 90088 05396",

  // Instagram handle & full profile link
  instagramHandle: "_themocklab_",
  instagramUrl: "https://www.instagram.com/_themocklab_/?hl=en#",
};

/* ────────────────────────────────────────────────────────────
   NAVBAR — Scroll behaviour
──────────────────────────────────────────────────────────── */
const navbar = document.getElementById("navbar");
const navLinks = document.getElementById("navLinks");

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 60);
  updateActiveNavLink();
}, { passive: true });

/* Active nav link highlighting */
function updateActiveNavLink() {
  const sections = document.querySelectorAll("section[id]");
  const scrollPos = window.scrollY + 120;
  sections.forEach((sec) => {
    const link = document.querySelector(`.nav-link[href="#${sec.id}"]`);
    if (!link) return;
    const inView = sec.offsetTop <= scrollPos && sec.offsetTop + sec.offsetHeight > scrollPos;
    link.classList.toggle("active", inView);
  });
}

/* ────────────────────────────────────────────────────────────
   MOBILE MENU
──────────────────────────────────────────────────────────── */
const hamburger     = document.getElementById("hamburger");
const mobileMenu    = document.getElementById("mobileMenu");
const mobileOverlay = document.getElementById("mobileOverlay");
const mobileClose   = document.getElementById("mobileClose");

function openMenu()  { mobileMenu.classList.add("open"); mobileOverlay.classList.add("open"); document.body.style.overflow = "hidden"; }
function closeMenu() { mobileMenu.classList.remove("open"); mobileOverlay.classList.remove("open"); document.body.style.overflow = ""; }

hamburger.addEventListener("click", openMenu);
mobileClose.addEventListener("click", closeMenu);
mobileOverlay.addEventListener("click", closeMenu);

document.querySelectorAll(".mobile-link").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

/* ────────────────────────────────────────────────────────────
   MENU TABS
──────────────────────────────────────────────────────────── */
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    // Update buttons
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    // Update grids
    const target = btn.dataset.tab;
    document.querySelectorAll(".menu-grid").forEach((grid) => {
      grid.classList.remove("active");
    });
    const targetGrid = document.getElementById(`tab-${target}`);
    if (targetGrid) {
      targetGrid.classList.add("active");
      // Re-trigger reveals for newly shown items
      targetGrid.querySelectorAll(".reveal").forEach((el) => {
        el.classList.remove("visible");
        setTimeout(() => el.classList.add("visible"), 50);
      });
    }
  });
});

/* ────────────────────────────────────────────────────────────
   SCROLL REVEAL (IntersectionObserver)
──────────────────────────────────────────────────────────── */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
);

function observeRevealElements() {
  document.querySelectorAll(".reveal:not(.visible)").forEach((el) => {
    revealObserver.observe(el);
  });
}
observeRevealElements();

// Staggered delays for grid children
document.querySelectorAll(".drink-card, .service-card, .gallery-item").forEach((el, i) => {
  el.style.transitionDelay = `${(i % 4) * 0.1}s`;
});

/* ────────────────────────────────────────────────────────────
   SMOOTH SCROLL for all anchor links
──────────────────────────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (e) => {
    const target = document.querySelector(anchor.getAttribute("href"));
    if (target) {
      e.preventDefault();
      const offset = 72; // navbar height
      window.scrollTo({ top: target.offsetTop - offset, behavior: "smooth" });
    }
  });
});

/* ────────────────────────────────────────────────────────────
   WHATSAPP HELPERS
──────────────────────────────────────────────────────────── */
function buildWhatsAppURL(message) {
  const phone = CONFIG.whatsappNumber.replace(/\D/g, "");
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${phone}?text=${encoded}`;
}

function openWhatsApp(message) {
  const url = buildWhatsAppURL(message);
  window.open(url, "_blank", "noopener,noreferrer");
}

/* ────────────────────────────────────────────────────────────
   BOOKING FORM — Build WhatsApp message and open
──────────────────────────────────────────────────────────── */
const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", (e) => {
  e.preventDefault();

  // Field references
  const fields = {
    clientName:    document.getElementById("clientName"),
    clientPhone:   document.getElementById("clientPhone"),
    eventDate:     document.getElementById("eventDate"),
    guestCount:    document.getElementById("guestCount"),
    eventType:     document.getElementById("eventType"),
    eventLocation: document.getElementById("eventLocation"),
    drinkPref:     document.getElementById("drinkPref"),
    message:       document.getElementById("message"),
  };

  // Validate required fields
  let isValid = true;
  const required = ["clientName","clientPhone","eventDate","guestCount","eventType","eventLocation","drinkPref"];

  required.forEach((key) => {
    const el = fields[key];
    el.classList.remove("error");
    if (!el.value.trim()) {
      el.classList.add("error");
      isValid = false;
    }
  });

  if (!isValid) {
    const firstError = bookingForm.querySelector(".error");
    if (firstError) {
      firstError.focus();
      firstError.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    return;
  }

  // Format date nicely
  const rawDate = fields.eventDate.value;
  const dateDisplay = rawDate
    ? new Date(rawDate + "T00:00:00").toLocaleDateString("en-IN", {
        weekday: "long", year: "numeric", month: "long", day: "numeric",
      })
    : "Not specified";

  // Build message
  const msg = [
    "🥂 *New Event Enquiry — THE MOCK LAB*",
    "",
    `👤 *Name:* ${fields.clientName.value.trim()}`,
    `📱 *Phone:* ${fields.clientPhone.value.trim()}`,
    `📅 *Event Date:* ${dateDisplay}`,
    `📍 *Location:* ${fields.eventLocation.value.trim()}`,
    `🎉 *Event Type:* ${fields.eventType.value}`,
    `👥 *Guests:* ${fields.guestCount.value}`,
    `🍹 *Requirements:* ${fields.drinkPref.value}`,
    fields.message.value.trim()
      ? `💬 *Message:* ${fields.message.value.trim()}`
      : "",
    "",
    "Looking forward to making this celebration unforgettable! ✨",
  ]
    .filter((line) => line !== undefined && line !== null)
    .join("\n");

  // Open WhatsApp
  openWhatsApp(msg);

  // Show success state
  showFormSuccess(bookingForm, {
    icon: "ri-checkbox-circle-line",
    title: "Enquiry Sent!",
    text: "WhatsApp has opened with your details. Our team will confirm your booking shortly.",
    ctaText: "Send Another Enquiry",
  });
});

/* ────────────────────────────────────────────────────────────
   CONTACT FORM — Quick WhatsApp message
──────────────────────────────────────────────────────────── */
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name  = document.getElementById("cName");
  const phone = document.getElementById("cPhone");
  const msg   = document.getElementById("cMsg");

  let valid = true;
  [name, phone, msg].forEach((el) => {
    el.classList.remove("error");
    if (!el.value.trim()) { el.classList.add("error"); valid = false; }
  });
  if (!valid) return;

  const message = [
    "👋 *Quick Enquiry — THE MOCK LAB*",
    "",
    `👤 *Name:* ${name.value.trim()}`,
    `📱 *Phone:* ${phone.value.trim()}`,
    `💬 *Message:* ${msg.value.trim()}`,
  ].join("\n");

  openWhatsApp(message);

  showFormSuccess(contactForm.closest(".contact-form-wrap"), {
    icon: "ri-checkbox-circle-line",
    title: "Message Sent!",
    text: "WhatsApp has opened with your message. We'll get back to you soon.",
    ctaText: "Send Another Message",
  });
});

/* ────────────────────────────────────────────────────────────
   SHARED — Show form success state
──────────────────────────────────────────────────────────── */
function showFormSuccess(container, { icon, title, text, ctaText }) {
  const original = container.innerHTML;

  const successHTML = `
    <div class="form-success" style="display:flex;flex-direction:column;align-items:center;">
      <i class="${icon}" style="font-size:3rem;color:#27ae60;margin-bottom:16px;"></i>
      <h3 style="font-family:var(--font-serif);font-size:1.5rem;margin-bottom:12px;">${title}</h3>
      <p style="margin-bottom:24px;text-align:center;">${text}</p>
      <button class="btn btn-outline" id="resetFormBtn">${ctaText}</button>
    </div>
  `;

  container.innerHTML = successHTML;

  document.getElementById("resetFormBtn").addEventListener("click", () => {
    container.innerHTML = original;
    // Re-attach event listener for contact form
    const newContact = document.getElementById("contactForm");
    if (newContact) {
      newContact.addEventListener("submit", contactFormHandler);
    }
  });
}

// Allow contact form reset to work
function contactFormHandler(e) {
  e.preventDefault();
  const name  = document.getElementById("cName");
  const phone = document.getElementById("cPhone");
  const msg   = document.getElementById("cMsg");
  let valid = true;
  [name, phone, msg].forEach((el) => {
    el.classList.remove("error");
    if (!el.value.trim()) { el.classList.add("error"); valid = false; }
  });
  if (!valid) return;
  const message = [
    "👋 *Quick Enquiry — THE MOCK LAB*","",
    `👤 *Name:* ${name.value.trim()}`,
    `📱 *Phone:* ${phone.value.trim()}`,
    `💬 *Message:* ${msg.value.trim()}`,
  ].join("\n");
  openWhatsApp(message);
}

/* ────────────────────────────────────────────────────────────
   DYNAMIC WHATSAPP LINKS — Inject config numbers & social links
──────────────────────────────────────────────────────────── */
function applyConfigLinks() {
  const phone = CONFIG.whatsappNumber.replace(/\D/g, "");
  const ig    = CONFIG.instagramHandle;
  const igUrl = CONFIG.instagramUrl;

  // Replace WhatsApp hrefs
  document.querySelectorAll(`a[href*="wa.me/91XXXXXXXXXX"]`).forEach((el) => {
    el.href = el.href.replace("91XXXXXXXXXX", phone);
  });

  // Replace phone hrefs
  document.querySelectorAll(`a[href*="tel:+91XXXXXXXXXX"]`).forEach((el) => {
    el.href = `tel:+${phone}`;
  });

  // Replace Instagram hrefs
  document.querySelectorAll(`a[href*="YOUR_INSTAGRAM_HANDLE"]`).forEach((el) => {
    el.href = igUrl;
    if (el.textContent.includes("YOUR_INSTAGRAM_HANDLE")) {
      el.textContent = el.textContent.replace("YOUR_INSTAGRAM_HANDLE", `@${ig}`);
    }
  });

  // Replace displayed text placeholders
  document.querySelectorAll("span, strong").forEach((el) => {
    if (el.children.length === 0) {
      if (el.textContent.includes("91XXXXXXXXXX") || el.textContent.includes("+91 XXXXX")) {
        el.textContent = CONFIG.whatsappDisplay;
      }
      if (el.textContent.includes("YOUR_INSTAGRAM_HANDLE")) {
        el.textContent = el.textContent.replace("YOUR_INSTAGRAM_HANDLE", `@${ig}`);
      }
    }
  });
}

// Always ensure links are active and current
applyConfigLinks();

/* ────────────────────────────────────────────────────────────
   FOOTER YEAR
──────────────────────────────────────────────────────────── */
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ────────────────────────────────────────────────────────────
   ACTIVE NAV LINK STYLE
──────────────────────────────────────────────────────────── */
const navStyle = document.createElement("style");
navStyle.textContent = `.nav-link.active { color: var(--champagne); }
.nav-link.active::after { width: 100%; }`;
document.head.appendChild(navStyle);

/* ────────────────────────────────────────────────────────────
   RE-OBSERVE after tab switch (MutationObserver)
──────────────────────────────────────────────────────────── */
const menuSection = document.getElementById("menu");
if (menuSection) {
  new MutationObserver(() => observeRevealElements()).observe(menuSection, {
    childList: true, subtree: true, attributes: true, attributeFilter: ["class"],
  });
}
