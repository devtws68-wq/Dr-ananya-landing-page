(() => {
  const config = window.DIETITIAN_CONTACT || {};
  const phone = config.phoneDisplay || "+91 98765 43210";
  const phoneHref = `tel:${config.phoneDial || "+919876543210"}`;
  const whatsappHref = `https://wa.me/${config.whatsappNumber || "919876543210"}?text=${encodeURIComponent(config.whatsappMessage || "Hello Dr. Ananya, I want to book a diet consultation.")}`;
  const email = config.email || "hello@example.com";
  document.querySelectorAll(".phone-link").forEach((el) => { el.href = phoneHref; });
  document.querySelectorAll(".phone-text").forEach((el) => { el.textContent = phone; });
  document.querySelectorAll(".whatsapp-link").forEach((el) => { el.href = whatsappHref; });
  document.querySelectorAll(".email-link").forEach((el) => { el.href = `mailto:${email}`; });
  document.querySelectorAll(".email-text").forEach((el) => { el.textContent = email; });
  document.querySelectorAll(".facebook-link").forEach((el) => { el.href = config.facebookUrl || "https://www.facebook.com/your-page"; });
  document.querySelectorAll(".instagram-link").forEach((el) => { el.href = config.instagramUrl || "https://www.instagram.com/your-profile/"; });
  document.getElementById("year").textContent = new Date().getFullYear();

  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  menuButton.addEventListener("click", () => {
    const expanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!expanded));
    menuButton.setAttribute("aria-label", expanded ? "Open navigation" : "Close navigation");
    nav.classList.toggle("open", !expanded);
  });
  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
  }));

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  const form = document.getElementById("enquiry-form");
  const status = form.querySelector(".form-status");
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
      `Preferred time: ${values.get("time")}`
    ].join("\n");
    status.textContent = "Opening WhatsApp with your enquiry. Please review and send your message to complete the booking request.";
    window.open(`https://wa.me/${config.whatsappNumber || "919876543210"}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  });
})();
