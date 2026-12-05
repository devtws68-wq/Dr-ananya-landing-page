(() => {
  const config = window.DIETITIAN_CONTACT || {};
  const phone = config.phoneDisplay || "+91 85350 67778";
  const phoneHref = `tel:${config.phoneDial || "+918535067778"}`;
  const whatsappHref = `https://wa.me/${config.whatsappNumber || "918535067778"}?text=${encodeURIComponent(config.whatsappMessage || "Hello Dr. Ananya, I want to book a diet consultation.")}`;
  const email = config.email || "hello@example.com";
  document.querySelectorAll(".phone-link").forEach((el) => { el.href = phoneHref; });
  document.querySelectorAll(".phone-text").forEach((el) => { el.textContent = phone; });
  document.querySelectorAll(".whatsapp-link").forEach((el) => { el.href = whatsappHref; });
  document.querySelectorAll(".email-link").forEach((el) => { el.href = `mailto:${email}`; });
  document.querySelectorAll(".email-text").forEach((el) => { el.textContent = email; });
  document.querySelectorAll(".facebook-link").forEach((el) => { el.href = config.facebookUrl || "https://www.facebook.com/your-page"; });
  document.querySelectorAll(".instagram-link").forEach((el) => { el.href = config.instagramUrl || "https://www.instagram.com/your-profile/"; });
  const year = document.getElementById("year"); if (year) year.textContent = new Date().getFullYear();

  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const expanded = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!expanded));
      menuButton.setAttribute("aria-label", expanded ? "Open navigation" : "Close navigation");
      nav.classList.toggle("open", !expanded);
    });
    nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
      nav.classList.remove("open"); menuButton.setAttribute("aria-expanded", "false"); menuButton.setAttribute("aria-label", "Open navigation");
    }));
  }

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add("is-visible"); currentObserver.unobserve(entry.target); } });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => observer.observe(item));
  } else revealItems.forEach((item) => item.classList.add("is-visible"));

  if (window.matchMedia("(pointer:fine)").matches) {
    const cursor = document.createElement("div"); cursor.className = "cursor-reveal"; cursor.textContent = "Explore"; document.body.appendChild(cursor);
    window.addEventListener("mousemove", (event) => { cursor.style.left = `${event.clientX}px`; cursor.style.top = `${event.clientY}px`; });
    document.querySelectorAll("h1,h2,.testimonial-layout,.service-card").forEach((el) => {
      el.addEventListener("mouseenter", () => cursor.classList.add("active"));
      el.addEventListener("mouseleave", () => cursor.classList.remove("active"));
    });
  }

  const map = document.querySelector(".location-map");
  const mapDirections = document.querySelector(".map-directions");
  if (map) map.src = config.mapEmbedUrl || "https://www.google.com/maps?q=Mayur%20Vihar%20Delhi&z=13&output=embed";
  if (mapDirections) mapDirections.href = config.mapUrl || "https://www.google.com/maps/search/?api=1&query=Mayur+Vihar+Delhi";

  const form = document.getElementById("enquiry-form");
  const status = form?.querySelector(".form-status");
  if (form) {
    const dateInput = form.querySelector('input[name="date"]');
    if (dateInput) {
      const today = new Date();
      const offset = today.getTimezoneOffset();
      const localToday = new Date(today.getTime() - offset * 60000).toISOString().slice(0, 10);
      dateInput.min = localToday;
    }
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const values = new FormData(form);
      const message = [
        "Hello Dr. Ananya, I want to book a diet consultation.",
        `Name: ${values.get("name")}`,
        `Phone: ${values.get("phone")}`,
        `Email: ${values.get("email")}`,
        `Age: ${values.get("age")}`,
        `Health goal: ${values.get("goal")}`,
        `Preferred date: ${values.get("date")}`,
        `Preferred time: ${values.get("time")}`
      ].join("\n");
      if (status) status.textContent = "Opening WhatsApp with your enquiry. Please review and send your message to complete the booking request.";
      window.open(`https://wa.me/${config.whatsappNumber || "918535067778"}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
    });
  }
})();
