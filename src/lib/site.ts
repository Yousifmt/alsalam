// Contact details and links used across the whole site — edit them here once.

export type Lang = "en" | "ar";

export const SITE = {
  phone: "17686200",
  phoneHref: "tel:+97317686200",
  whatsappNumber: "97317686200",
  email: "Dr.m@alsalamtraining.com",
  instagram: {
    href: "https://www.instagram.com/alsalam.training.bh/",
    handle: "@alsalam.training.bh",
  },
  linkedin: {
    href: "https://www.linkedin.com/company/al-salam-training-centre/",
    label: "Al-Salam Training Centre",
  },
  tiktok: {
    href: "https://www.tiktok.com/@alsalam.training.bh",
    handle: "@alsalam.training.bh",
  },
  mapsHref: "https://maps.app.goo.gl/roveiLnUGFJL1KaQ7",
  mapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3579.094215278784!2d50.5332850759381!3d26.22591697706318!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e49a8ad0504e765%3A0x153924e650d9972b!2sAl%20Salam%20Training%20Centre!5e0!3m2!1sen!2sbh!4v1722426462615!5m2!1sen!2sbh",
  address: {
    en: ["Al Salam Training Centre W.L.L", "Flat 131, Building 79, Road 2802, Block 428", "Al Seef, Kingdom of Bahrain"],
    ar: ["مركز السلام للتدريب ذ.م.م", "شقة 131، مبنى 79، طريق 2802، مجمع 428", "السيف، مملكة البحرين"],
  },
} as const;

/** WhatsApp chat link, optionally with a prefilled message. */
export function whatsappLink(message?: string) {
  const base = `https://wa.me/${SITE.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const WA_MESSAGES: Record<"general" | "reserve" | "register", Record<Lang, string>> = {
  general: {
    en: "Hello! I'd like to know more about your courses.",
    ar: "مرحبًا! أرغب بمعرفة المزيد عن دوراتكم.",
  },
  reserve: {
    en: "Hello! I'd like to reserve a seat in your next batch.",
    ar: "مرحبًا! أرغب بحجز مقعد في الدفعة القادمة.",
  },
  register: {
    en: "Hello! I'd like to register for one of your courses.",
    ar: "مرحبًا! أرغب بالتسجيل في إحدى دوراتكم.",
  },
};
