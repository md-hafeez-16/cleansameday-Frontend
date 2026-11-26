/**
 * Conversion tracking helpers (Google Tag Manager: GTM-NSXRXMHG).
 *
 * Every tracked action pushes ONE event to window.dataLayer.
 * GTM picks these up with "Custom Event" triggers.
 *
 *  Event name        Fired when                         Extra variables
 *  ───────────────── ────────────────────────────────── ───────────────────────────────
 *  whatsapp_click    any WhatsApp button is clicked      cta_location, service_name
 *  phone_click       any tel: phone link is clicked      cta_location
 *  form_submit       a form is submitted successfully    form_name, service_name
 *
 *  Every event also carries: page_path, page_title
 *
 * Never put personal data (name, email, phone, address) in these events:
 * Google Ads / GA4 policies forbid sending PII.
 */

export const CONTACT = {
  phoneHref: "tel:+971549936911",
  phoneDisplay: "+971 549 936911",
  whatsappNumber: "971549936911", // wa.me format: digits only, no "+"
};

export const TRACKING_EVENTS = {
  WHATSAPP_CLICK: "whatsapp_click",
  PHONE_CLICK: "phone_click",
  FORM_SUBMIT: "form_submit",
};

/** Where on the site the click happened (value of `cta_location`). */
export const CTA_LOCATIONS = {
  FLOATING: "floating_button",
  SERVICE_DETAIL: "service_detail",
  HEADER: "header",
  FOOTER: "footer",
  BOOKING_PAGE: "booking_page",
  PRIVACY_PAGE: "privacy_page",
  TERMS_PAGE: "terms_page",
  HELP_CENTER: "help_center",
  HOME_HERO: "home_hero",
  CONTACT_PAGE: "contact_page",
};

/** Which form was submitted (value of `form_name`). */
export const FORM_NAMES = {
  SERVICE_BOOKING: "service_booking", // /bookings/:id (booked from a service page)
  GENERAL_BOOKING: "general_booking", // /navbooking ("Book Now" in the navbar)
  CONTACT: "contact_form", // /contact-us
};

export const pushEvent = (event, params = {}) => {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event,
    page_path: window.location.pathname,
    page_title: document.title,
    ...params,
  });
};

export const whatsappUrl = (message) =>
  `https://wa.me/${CONTACT.whatsappNumber}${
    message ? `?text=${encodeURIComponent(message)}` : ""
  }`;

export const trackWhatsAppClick = (ctaLocation, serviceName) =>
  pushEvent(TRACKING_EVENTS.WHATSAPP_CLICK, {
    cta_location: ctaLocation,
    service_name: serviceName || undefined,
  });

export const trackPhoneClick = (ctaLocation) =>
  pushEvent(TRACKING_EVENTS.PHONE_CLICK, { cta_location: ctaLocation });

export const trackFormSubmit = (formName, serviceName) =>
  pushEvent(TRACKING_EVENTS.FORM_SUBMIT, {
    form_name: formName,
    service_name: serviceName || undefined,
  });

/**
 * Spread onto an <a> so the link is tracked AND clearly labelled for GTM
 * click triggers (id, class, data-* attributes) as a fallback.
 *   <a {...whatsappLinkProps(CTA_LOCATIONS.FLOATING)}>…</a>
 */
export const whatsappLinkProps = (ctaLocation, { serviceName, message } = {}) => ({
  id: `whatsapp-${ctaLocation.replace(/_/g, "-")}`,
  href: whatsappUrl(message),
  target: "_blank",
  rel: "noopener noreferrer",
  "data-cta": "whatsapp",
  "data-cta-location": ctaLocation,
  ...(serviceName ? { "data-service": serviceName } : {}),
  onClick: () => trackWhatsAppClick(ctaLocation, serviceName),
});

/**   <a {...phoneLinkProps(CTA_LOCATIONS.HEADER)}>…</a> */
export const phoneLinkProps = (ctaLocation) => ({
  id: `phone-${ctaLocation.replace(/_/g, "-")}`,
  href: CONTACT.phoneHref,
  "data-cta": "phone",
  "data-cta-location": ctaLocation,
  onClick: () => trackPhoneClick(ctaLocation),
});
