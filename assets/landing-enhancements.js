import { brandConfig } from "./brand-config.js";

const contact = brandConfig.contact;
const whatsappHref = (message = contact.whatsappMessage) =>
  `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
const iconMarkup = {
  whatsapp:
    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.08 0C5.5 0 .14 5.35.14 11.94c0 2.1.55 4.15 1.6 5.96L.05 24l6.25-1.64a11.9 11.9 0 0 0 5.77 1.47h.01c6.58 0 11.94-5.36 11.94-11.94a11.86 11.86 0 0 0-3.5-8.41Zm-8.44 18.33h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.71.97.99-3.62-.23-.37a9.88 9.88 0 0 1-1.52-5.26c0-5.45 4.44-9.89 9.9-9.89a9.83 9.83 0 0 1 7 2.9 9.83 9.83 0 0 1 2.9 7c0 5.46-4.44 9.9-9.92 9.9Zm5.43-7.41c-.3-.15-1.77-.87-2.05-.97-.28-.1-.48-.15-.68.15-.2.3-.78.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.5a9.07 9.07 0 0 1-1.68-2.09c-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.08-.15-.68-1.64-.93-2.25-.25-.6-.5-.52-.68-.53l-.58-.01c-.2 0-.52.08-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.47 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.09 4.49.71.31 1.26.5 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.08-.12-.27-.2-.57-.35Z"/></svg>',
  facebook:
    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.4c0-3.03 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.95.93-1.95 1.88v2.27h3.32l-.53 3.49h-2.79V24C19.61 23.1 24 18.1 24 12.07Z"/></svg>',
  instagram:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="18" cy="6" r="1" fill="currentColor" stroke="none"/></svg>',
  location:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>',
};

const makeIconLink = ({ href, label, icon, className }) => {
  const link = document.createElement("a");
  link.className = className;
  link.href = href;
  link.setAttribute("aria-label", label);
  link.innerHTML = iconMarkup[icon];
  link.append(document.createTextNode(label));
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  return link;
};

const updateVisibleContactLinks = () => {
  document.querySelectorAll('a[href^="tel:"]').forEach((link) => {
    link.href = `tel:${contact.phoneNumber}`;
    if (link.hasAttribute("aria-label")) {
      link.setAttribute("aria-label", `Call ${brandConfig.name}`);
    }
    if (link.closest(".nutrition-announcement")) {
      link.textContent = `Call us · ${contact.phoneDisplay}`;
    } else if (link.closest(".nutrition-contact-details")) {
      const number = link.querySelector("strong");
      if (number) number.textContent = contact.phoneDisplay;
    } else if (!link.classList.contains("nutrition-button") && !link.hasAttribute("aria-label")) {
      link.textContent = contact.phoneDisplay;
    }
  });

  document.querySelectorAll('a[href^="mailto:"]').forEach((link) => {
    link.href = `mailto:${contact.email}`;
    if (link.closest(".nutrition-contact-details")) {
      const address = link.querySelector("strong");
      if (address) address.textContent = contact.email;
    } else if (!link.classList.contains("nutrition-button")) {
      link.textContent = contact.email;
    }
  });

  document.querySelectorAll('a[href^="https://wa.me/"]').forEach((link) => {
    link.href = whatsappHref();
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.setAttribute("aria-label", `Chat with ${brandConfig.name} on WhatsApp`);
    link.title = "Chat on WhatsApp";
  });
};

const updateBranding = () => {
  document.title = `${brandConfig.name} | ${brandConfig.title}`;
  let favicon = document.querySelector('link[rel="icon"]');
  if (!favicon) {
    favicon = document.createElement("link");
    favicon.rel = "icon";
    document.head.append(favicon);
  }
  favicon.type = "image/svg+xml";
  favicon.href = "/icon.svg";
  document
    .querySelectorAll(".nutrition-brand-copy strong")
    .forEach((brand) => (brand.textContent = brandConfig.name));
  document
    .querySelectorAll(".nutrition-brand-copy small")
    .forEach((tagline) => (tagline.textContent = brandConfig.title));
  document.querySelectorAll(".nutrition-brand").forEach((brand) => {
    brand.setAttribute("aria-label", `${brandConfig.name} home`);
  });

  const heroHeading = document.querySelector(".nutrition-hero h1");
  if (heroHeading) heroHeading.textContent = "Eat Better. Feel Better. Live Healthier.";

  const heroIntro = document.querySelector(".nutrition-hero p");
  if (heroIntro) {
    heroIntro.textContent =
      "Personalised nutrition care to help you feel your best, build lasting habits, and make progress at your own pace.";
  }

  const heroCta = document.querySelector(".nutrition-hero .nutrition-button-cream");
  if (heroCta) heroCta.textContent = "Book a Consultation";
  const heroWhatsApp = document.querySelector(".nutrition-hero .nutrition-button-outline");
  if (heroWhatsApp) heroWhatsApp.textContent = "Chat on WhatsApp";

  const heroImage = document.querySelector(".nutrition-hero-image");
  if (heroImage) {
    heroImage.src = brandConfig.profileImage;
    heroImage.removeAttribute("srcset");
    heroImage.alt = `Professional portrait representing ${brandConfig.name}`;
  }

  const aboutHeading = document.querySelector("#about h2");
  if (aboutHeading) aboutHeading.textContent = "Nutrition care, centred on you.";

  const aboutCopy = document.querySelector("#about .nutrition-about-copy > p:not(.nutrition-lead)");
  if (aboutCopy) {
    aboutCopy.textContent =
      `${brandConfig.name} offers practical, compassionate nutrition guidance shaped around your health goals, food preferences, and everyday routine.`;
  }

  const aboutLead = document.querySelector("#about .nutrition-lead");
  if (aboutLead) aboutLead.textContent = brandConfig.name;

  const credentials = document.querySelector(".nutrition-profile-credentials");
  if (credentials) credentials.remove();
  const profileCredentials = document.createElement("div");
  profileCredentials.className = "nutrition-profile-credentials";
  profileCredentials.innerHTML =
    '<div class="nutrition-profile-credential"><strong>Qualifications <small>Sample — verify before publishing</small></strong></div><div class="nutrition-profile-credential"><strong>Experience <small>Sample — replace with verified details</small></strong></div>';
  const qualifications = profileCredentials.querySelectorAll(".nutrition-profile-credential");
  brandConfig.qualifications.forEach((qualification) => {
    const item = document.createElement("span");
    item.textContent = qualification;
    qualifications[0]?.append(item);
  });
  const experience = document.createElement("span");
  experience.textContent = brandConfig.experience;
  qualifications[1]?.append(experience);
  document.querySelector("#about .nutrition-about-copy")?.append(profileCredentials);

  const navCta = document.querySelector(".nutrition-nav-cta");
  if (navCta) navCta.textContent = "Book a consultation";

  const contactHeading = document.querySelector("#contact h2");
  if (contactHeading) contactHeading.textContent = "Take the first step towards feeling better.";

  document.querySelectorAll(".nutrition-header nav a").forEach((link) => {
    if (link.textContent.trim() === "Why NutriCare") link.textContent = "Why choose me";
  });

  document.querySelectorAll("a[href*='maps.google.com'], .nutrition-hours").forEach((item) =>
    item.remove(),
  );

  const processNav = document.createElement("a");
  processNav.href = "#consultation-process";
  processNav.textContent = "How it works";
  const contactNav = document.querySelector('.nutrition-header nav a[href="#contact"]');
  if (contactNav && !document.querySelector('.nutrition-header nav a[href="#consultation-process"]')) {
    contactNav.before(processNav);
  }

  const textNodes = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      return node.parentElement?.closest("script, style")
        ? NodeFilter.FILTER_REJECT
        : NodeFilter.FILTER_ACCEPT;
    },
  });
  while (textNodes.nextNode()) {
    textNodes.currentNode.textContent = textNodes.currentNode.textContent
      .replaceAll("NutriCare Wellness", brandConfig.name)
      .replaceAll("NutriCare", brandConfig.name)
      .replaceAll("Dr. Ananya Sharma", brandConfig.name)
      .replaceAll("Dr. Ananya", brandConfig.name);
  }
};

const fixPhotos = () => {
  const photos = [
    {
      selector: "#vsl .nutrition-cover-image",
      src: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1600&q=88",
      alt: "A colorful, nourishing meal with fresh vegetables and whole foods",
    },
    {
      selector: "#about .nutrition-cover-image",
      src: brandConfig.profileImage,
      alt: `Professional portrait representing ${brandConfig.name}`,
    },
    {
      selector: "#why-us .nutrition-cover-image",
      src: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=1600&q=88",
      alt: "Fresh ingredients being prepared for a healthy meal",
    },
  ];

  photos.forEach(({ selector, src, alt }) => {
    const image = document.querySelector(selector);
    if (!image) return;
    image.src = src;
    image.removeAttribute("srcset");
    image.removeAttribute("sizes");
    image.alt = alt;
    image.addEventListener(
      "error",
      () => {
        image.src =
          "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1400&q=85";
      },
      { once: true },
    );
  });
};

const updateServices = () => {
  const services = [
    [
      "Weight Management",
      "Build sustainable routines and balanced meals that support your personal weight goals—without crash diets.",
    ],
    [
      "PCOS / PCOD Nutrition",
      "Explore practical, nourishing habits shaped around your preferences and your clinician’s guidance.",
    ],
    [
      "Thyroid Nutrition",
      "Get thoughtful food and lifestyle support that complements your thyroid care plan.",
    ],
    [
      "Diabetes Nutrition",
      "Find realistic ways to plan meals and build confidence alongside your diabetes care team.",
    ],
    [
      "Women’s Wellness",
      "Nutrition support for changing needs, wellbeing, and the rhythms of everyday life.",
    ],
    [
      "Personalized Diet Plans",
      "One-to-one guidance tailored to your health goals, food preferences, and daily routine.",
    ],
  ];

  document.querySelectorAll(".nutrition-service-card").forEach((card, index) => {
    const [title, description] = services[index] ?? [];
    if (!title) return;
    const heading = card.querySelector("h3");
    const summary = card.querySelector("p");
    if (heading) heading.textContent = title;
    if (summary) summary.textContent = description;
    const link = card.querySelector("a");
    if (link) link.setAttribute("aria-label", `Enquire about ${title}`);
  });

  const heading = document.querySelector("#services h2");
  if (heading) heading.textContent = "Nutrition support for every season of life.";
};

const updateWhyChooseMe = () => {
  const heading = document.querySelector("#why-us h2");
  if (heading) heading.textContent = "A healthier way forward, together.";

  const introduction = document.querySelector("#why-us .nutrition-why-copy > p");
  if (introduction) {
    introduction.textContent =
      "Thoughtful, evidence-informed support to help you make healthy changes that last.";
  }

  const statements = [
    "Personalized nutrition plans shaped around your health, food preferences, and lifestyle.",
    "Expert, compassionate guidance to help you make informed choices.",
    "Regular progress tracking and thoughtful plan adjustments.",
    "Sustainable habits designed to feel achievable in everyday life.",
  ];
  const benefitCopy = document.querySelectorAll("#why-us .nutrition-why-copy p");
  benefitCopy.forEach((item, index) => {
    if (index === 0) return;
    if (statements[index]) item.textContent = statements[index];
  });
  document.querySelectorAll("#why-us .nutrition-why-copy strong").forEach((item, index) => {
    const labels = [
      "Personalized plans",
      "Expert guidance",
      "Regular progress tracking",
      "Sustainable healthy habits",
    ];
    if (labels[index]) item.textContent = labels[index];
  });
  const whyEyebrow = document.querySelector("#why-us .nutrition-eyebrow");
  if (whyEyebrow) whyEyebrow.textContent = "WHY WORK WITH ME";
};

const addConsultationProcess = () => {
  if (document.querySelector("#consultation-process")) return;
  const section = document.createElement("section");
  section.id = "consultation-process";
  section.className = "nutrition-process nutrition-section";
  section.innerHTML =
    '<div class="nutrition-container"><div class="nutrition-section-heading"><span class="nutrition-eyebrow">YOUR JOURNEY</span><h2>A simple, supportive process.</h2><p>Thoughtful guidance at every step, from your first conversation to lasting progress.</p></div><div class="nutrition-process-grid"><article class="nutrition-process-card"><span class="nutrition-process-number">01</span><h3>Book Consultation</h3><p>Choose a time to start a conversation about your nutrition goals.</p></article><article class="nutrition-process-card"><span class="nutrition-process-number">02</span><h3>Discuss Health Goals</h3><p>Share your health history, preferences, and what matters to you.</p></article><article class="nutrition-process-card"><span class="nutrition-process-number">03</span><h3>Get Your Personalized Diet Plan</h3><p>Receive practical recommendations tailored to your everyday life.</p></article><article class="nutrition-process-card"><span class="nutrition-process-number">04</span><h3>Track Your Progress</h3><p>Check in, celebrate progress, and adjust your plan as needed.</p></article></div></div>';
  document.querySelector("#testimonials")?.after(section);
};

const updateTestimonials = () => {
  const testimonials = [
    {
      quote: "The meal ideas felt practical for my routine, and I never felt like I had to give up the foods I enjoy.",
      name: "Sample client 1",
    },
    {
      quote: "I appreciated having small, realistic steps to work on instead of a strict plan that was hard to follow.",
      name: "Sample client 2",
    },
    {
      quote: "The regular check-ins helped me stay focused and make thoughtful changes at my own pace.",
      name: "Sample client 3",
    },
    {
      quote: "The guidance felt personal and supportive. It helped me feel more confident about everyday food choices.",
      name: "Sample client 4",
    },
    {
      quote: "I liked that my preferences and schedule were considered when discussing a healthier routine.",
      name: "Sample client 5",
    },
  ];
  const grid = document.querySelector(".nutrition-testimonial-grid");
  if (!grid) return;
  const cards = Array.from(grid.querySelectorAll(".nutrition-testimonial"));
  while (cards.length < testimonials.length) {
    const template = cards[0];
    if (!template) break;
    const copy = template.cloneNode(true);
    grid.append(copy);
    cards.push(copy);
  }
  cards.slice(testimonials.length).forEach((card) => card.remove());
  cards.slice(0, testimonials.length).forEach((card, index) => {
    const quote = card.querySelector("blockquote, p");
    const author = card.querySelector("strong");
    if (quote) quote.textContent = `“${testimonials[index].quote}”`;
    if (author) author.textContent = testimonials[index].name;
    const avatar = card.querySelector(".nutrition-avatar");
    if (avatar) avatar.textContent = String(index + 1);
    card.querySelectorAll("span").forEach((item) => {
      if (item.textContent.trim() === "Fictional demo testimonial") {
        item.textContent = "Sample testimonial · replace before publishing";
      }
    });
  });
  const disclaimer = document.querySelector(".nutrition-demo-disclaimer");
  if (disclaimer) {
    disclaimer.textContent =
      "All five testimonials are fictional sample copy for preview only. Replace with real client feedback and permission before publishing.";
  }
};

const makeContactLink = ({ href, label, icon, className }) => {
  const link = document.createElement("a");
  link.className = className;
  link.href = href;
  link.append(document.createRange().createContextualFragment(iconMarkup[icon]));
  const text = document.createElement("span");
  text.textContent = label;
  link.append(text);
  if (href.startsWith("https://")) {
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }
  return link;
};

const createMapDisclosure = () => {
  const disclosure = document.createElement("div");
  disclosure.className = "nutrition-map-disclosure";
  const button = document.createElement("button");
  button.type = "button";
  button.className = "nutrition-location-trigger";
  button.setAttribute("aria-expanded", "false");
  button.setAttribute("aria-label", `Show map for ${contact.address}`);
  button.append(document.createRange().createContextualFragment(iconMarkup.location));
  const label = document.createElement("span");
  label.textContent = contact.address;
  button.append(label);

  const map = document.createElement("div");
  map.className = "nutrition-inline-map";
  map.hidden = true;
  const frame = document.createElement("iframe");
  frame.title = `Map showing ${contact.address}`;
  frame.loading = "lazy";
  frame.referrerPolicy = "no-referrer-when-downgrade";
  frame.allowFullscreen = true;
  map.append(frame);

  button.addEventListener("click", () => {
    const showMap = map.hidden;
    map.hidden = !showMap;
    button.setAttribute("aria-expanded", String(showMap));
    button.setAttribute(
      "aria-label",
      `${showMap ? "Hide" : "Show"} map for ${contact.address}`,
    );
    if (showMap && !frame.hasAttribute("src")) {
      frame.src = `https://maps.google.com/maps?q=${encodeURIComponent(contact.address)}&output=embed`;
    }
  });

  disclosure.append(button, map);
  return disclosure;
};

const addWhatsappContactDetails = () => {
  const details = document.querySelector(".nutrition-contact-details");
  if (details && !details.querySelector(".nutrition-whatsapp-detail")) {
    const link = makeContactLink({
      href: whatsappHref(),
      label: contact.phoneDisplay,
      icon: "whatsapp",
      className: "nutrition-contact-detail nutrition-whatsapp-detail",
    });
    link.setAttribute("aria-label", `WhatsApp ${contact.phoneDisplay}`);
    details.append(link);
  }

  const footerContact = document
    .querySelector('.nutrition-footer a[href^="mailto:"]')
    ?.closest(".nutrition-footer-column");
  if (footerContact && !footerContact.querySelector(".nutrition-whatsapp-detail")) {
    footerContact.append(
      makeContactLink({
        href: whatsappHref(),
        label: contact.phoneDisplay,
        icon: "whatsapp",
        className: "nutrition-contact-detail nutrition-whatsapp-detail",
      }),
    );
  }
};

const addLocationDetails = () => {
  const details = document.querySelector(".nutrition-contact-details");
  if (details && !details.querySelector(".nutrition-map-disclosure")) {
    details.append(createMapDisclosure());
  }

  const footerContact = document
    .querySelector('.nutrition-footer a[href^="mailto:"]')
    ?.closest(".nutrition-footer-column");
  if (footerContact && !footerContact.querySelector(".nutrition-map-disclosure")) {
    footerContact.append(createMapDisclosure());
  }
};

const addSocialLinks = () => {
  const socialItems = [
    {
      href: contact.facebookUrl,
      label: "Facebook",
      icon: "facebook",
    },
    {
      href: contact.instagramUrl,
      label: "Instagram",
      icon: "instagram",
    },
  ];

  const contactSection = document.querySelector(".nutrition-contact-content");
  if (contactSection && !contactSection.querySelector(".nutrition-social-links")) {
    const socialLinks = document.createElement("div");
    socialLinks.className = "nutrition-social-links";
    socialItems.forEach((item) =>
      socialLinks.append(
        makeIconLink({
          ...item,
          className: "nutrition-social-link",
        }),
      ),
    );
    contactSection.append(socialLinks);
  }

  const footer = document.querySelector(".nutrition-footer");
  const footerMain = footer?.querySelector(".nutrition-footer-main") ?? footer;
  const footerBrand = footer?.querySelector(".nutrition-footer-brand") ?? footerMain;
  if (footerBrand && !footerBrand.querySelector(".nutrition-social-links")) {
    const socialLinks = document.createElement("div");
    socialLinks.className = "nutrition-social-links nutrition-footer-socials";
    socialItems.forEach((item) =>
      socialLinks.append(
        makeIconLink({
          ...item,
          className: "nutrition-social-link",
        }),
      ),
    );
    footerBrand.append(socialLinks);
  }

  const footerNav = footer?.querySelector(".nutrition-footer-column");
  if (footerNav && !footerNav.querySelector('a[href="#consultation-process"]')) {
    const processLink = document.createElement("a");
    processLink.href = "#consultation-process";
    processLink.textContent = "How it works";
    footerNav.querySelector('a[href="#services"]')?.after(processLink);
  }
  footer?.querySelectorAll('a[href="#why-us"]').forEach((link) => {
    link.textContent = "Why choose me";
  });
};

const addFormField = (form, { name, label, type, placeholder, options }) => {
  if (form.elements.namedItem(name)) return;
  const field = document.createElement("label");
  field.innerHTML = `<span>${label} <span>*</span></span>`;
  const control = document.createElement(type === "select" ? "select" : "input");
  control.name = name;
  control.required = true;
  if (type !== "select") {
    control.type = type;
    control.placeholder = placeholder;
  } else {
    const prompt = document.createElement("option");
    prompt.value = "";
    prompt.disabled = true;
    prompt.selected = true;
    prompt.textContent = "Select a time";
    control.append(prompt);
    options.forEach(({ value, text }) => {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = text;
      control.append(option);
    });
  }
  field.append(control);
  form.querySelector(".nutrition-form-grid")?.append(field);
};

const updateEnquiryForm = () => {
  const form = document.querySelector(".nutrition-form");
  if (!form) return;
  const grid = form.querySelector(".nutrition-form-grid");
  if (!grid) return;

  const ageField = {
    name: "age",
    label: "Age",
    type: "number",
    placeholder: "Your age",
  };
  addFormField(form, ageField);
  const ageInput = form.elements.namedItem("age");
  if (ageInput) {
    ageInput.min = "1";
    ageInput.max = "120";
    ageInput.inputMode = "numeric";
  }
  addFormField(form, {
    name: "preferredTime",
    label: "Preferred consultation time",
    type: "select",
    options: [
      { value: "Morning", text: "Morning" },
      { value: "Afternoon", text: "Afternoon" },
      { value: "Evening", text: "Evening" },
    ],
  });

  const goalLabel = form.querySelector('select[name="goal"]')?.closest("label");
  const ageLabel = form.elements.namedItem("age")?.closest("label");
  const preferredTimeLabel = form.elements.namedItem("preferredTime")?.closest("label");
  if (goalLabel && ageLabel && preferredTimeLabel) {
    goalLabel.before(ageLabel, preferredTimeLabel);
  }

  const goalTitle = goalLabel?.querySelector(":scope > span");
  if (goalTitle?.firstChild) goalTitle.firstChild.textContent = "Health goal ";
  const goalSelect = form.elements.namedItem("goal");
  if (goalSelect) {
    goalSelect.replaceChildren();
    const prompt = document.createElement("option");
    prompt.value = "";
    prompt.disabled = true;
    prompt.selected = true;
    prompt.textContent = "Select your health goal";
    goalSelect.append(prompt);
    [
      "Weight Management",
      "PCOS / PCOD",
      "Thyroid Nutrition",
      "Diabetes Nutrition",
      "Women’s Wellness",
      "Personalized Diet Plan",
      "Other",
    ].forEach((goal) => {
      const option = document.createElement("option");
      option.value = goal;
      option.textContent = goal;
      goalSelect.append(option);
    });
  }

  const submitButton = form.querySelector('button[type="submit"]');
  if (submitButton) submitButton.textContent = "Book My Consultation";

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const message = [
      contact.whatsappMessage,
      "",
      `Name: ${data.get("name")}`,
      `Phone: ${data.get("phone")}`,
      `Email: ${data.get("email")}`,
      `Age: ${data.get("age")}`,
      `Health goal: ${data.get("goal")}`,
      `Preferred consultation time: ${data.get("preferredTime")}`,
      data.get("message") ? `Message: ${data.get("message")}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    window.open(whatsappHref(message), "_blank", "noopener,noreferrer");
  });
};

const attachStyles = () => {
  [
    "/assets/carousel.css",
    "/assets/landing-enhancements.css",
  ].forEach((href) => {
    if (document.querySelector(`link[href="${href}"]`)) return;
    const stylesheet = document.createElement("link");
    stylesheet.rel = "stylesheet";
    stylesheet.href = href;
    document.head.append(stylesheet);
  });
};

const addMotion = () => {
  if (!("IntersectionObserver" in window)) return;
  const targets = document.querySelectorAll(
    ".nutrition-hero-content, .nutrition-about-copy, .nutrition-about-image, .nutrition-section-heading, .nutrition-service-card, .nutrition-why-copy, .nutrition-testimonial, .nutrition-process-card, .nutrition-form-panel, .nutrition-contact-content",
  );
  document.documentElement.classList.add("nutrition-motion-ready");
  const observer = new IntersectionObserver(
    (entries, motionObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        motionObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -36px 0px" },
  );
  targets.forEach((target, index) => {
    target.classList.add("nutrition-reveal");
    target.style.setProperty("--nutrition-reveal-delay", `${(index % 4) * 70}ms`);
    observer.observe(target);
  });
};

const enhanceLandingPage = () => {
  attachStyles();
  updateBranding();
  fixPhotos();
  updateServices();
  updateWhyChooseMe();
  updateTestimonials();
  updateVisibleContactLinks();
  addConsultationProcess();
  addWhatsappContactDetails();
  addLocationDetails();
  addSocialLinks();
  updateEnquiryForm();
  addMotion();
};

if (document.readyState === "complete") {
  enhanceLandingPage();
} else {
  window.addEventListener("load", enhanceLandingPage, { once: true });
}
