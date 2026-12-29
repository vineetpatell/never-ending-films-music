export const BRAND_NAME = "Never Ending Films";
export const BRAND_TAGLINE = "You believe in us. We believe in you. Together, we create magic.";
export const BRAND_DESCRIPTION =
  "An independent creative production identity dedicated to music, films, cinematic storytelling and meaningful visual experiences.";

const configuredSiteUrl = import.meta.env["VITE_SITE_URL"];
export const SITE_URL = (
  typeof configuredSiteUrl === "string" && configuredSiteUrl.trim().length > 0
    ? configuredSiteUrl
    : "https://neverendingfilms.in"
).replace(/\/+$/, "");

export function absoluteUrl(path = "/"): string {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalizedPath}`;
}

export const CONTACT_EMAIL = "info@neverendingservices.com";
export const CONTACT_PHONE_DISPLAY = "+91 9406556785";
export const CONTACT_PHONE_HREF = "tel:+919406556785";
export const WHATSAPP_NUMBER = "+919406556785";
export const WHATSAPP_BASE_URL = "https://wa.me/919406556785";
export const WHATSAPP_MESSAGE =
  "Hello Never Ending Films! I would like to connect regarding a project or collaboration.";
export const WHATSAPP_LINK = `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

export const OFFICIAL_ADDRESS =
  "P1, Deep Sadan Bldg, Sundar Nagar, Malad West, Mumbai 400064, India.";
export const GET_DIRECTIONS_LINK =
  "https://www.google.com/maps/search/?api=1&query=P1%2C%20Deep%20Sadan%20Bldg%2C%20Sundar%20Nagar%2C%20Malad%20West%2C%20Mumbai%20400064";

export const MUMBAI_MAP_EMBED_URL =
  "https://www.google.com/maps?q=Mumbai%2C+Maharashtra%2C+India&z=11&output=embed";
export const MUMBAI_MAP_LINK =
  "https://www.google.com/maps/search/?api=1&query=Mumbai%2C+Maharashtra%2C+India";
export const NEVER_ENDING_FILMS_URL = "https://www.neverendingfilms.in/";
export const NEVER_ENDING_SERVICES_URL = "https://neverendingservices.com/";
