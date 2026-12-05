# Dr. Ananya Sharma — Dietitian landing page

A responsive, premium-style landing page for a fictional clinical dietitian brand. The existing repository contains an exported/static site (there is no Next.js source tree or package manifest), so this page is implemented in the existing static entry point and uses the repository's static-site deployment setup.

## Preview / deployment

Open `index.html` locally or deploy the repository using the existing Vercel configuration. The design uses remote Google Fonts and Unsplash images.

## Edit contact and social links

Update `assets/contact-config.js` before publishing:

- `phoneDisplay`, `phoneDial`, and `whatsappNumber`
- `email`
- `facebookUrl` and `instagramUrl`

The enquiry form validates all required fields in the browser and opens WhatsApp with the submitted details; it does not store or send form data to a backend. Update the sample placeholder details before accepting real enquiries.

## Content to personalize

Replace the qualification/experience placeholder, sample testimonial copy, sample contact number, and social links with verified, client-approved information. The page makes no health outcome guarantees.
