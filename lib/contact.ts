// Single source of truth for contact details. Edit here and the whole site updates.
export const contact = {
  company: "ALMÄSI MÄNPOWER LIMITED",
  short: "ALMÄSI",
  phone: "+254 790 393 717",
  phoneHref: "tel:+254790393717",
  whatsappNumber: "254790393717",
  email: "dishonmiingi9@gmail.com",
  emailHref: "mailto:dishonmiingi9@gmail.com",
  addressLines: ["Delta House - A 1", "Nairobi, Kenya"],
  // Google Maps embed (no API key needed). Replace with the exact embed link from Google Maps if you prefer.
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.8223298509433!2d36.81612497621278!3d-1.280258598707587!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f10d345c69a31%3A0xbfef8a6b1aa40ac0!2sDelta%20House%20-%20A%201!5e0!3m2!1sen!2ske!4v1797023220065!5m2!1sen!2ske",
  mapLink:
    "https://www.google.com/maps/search/?api=1&query=Delta+House+-+A+1%2C+Nairobi%2C+Kenya",
  // Add a licence / registration number here ONLY when it has been verified. It will then show on the Safety and About pages.
  licenceNumber: null as string | null,
  socials: [
    { name: "Facebook", href: "https://www.facebook.com/Kenkostravelconsultancy/" },
    { name: "Instagram", href: "https://www.instagram.com/kenkostravelconsultancy/" },
    { name: "Threads", href: "https://www.threads.com/@kenn_kosgei" },
    { name: "Linktree", href: "https://linktr.ee/kenkosrecruitmentandlogistics" },
  ],
};

export function whatsappLink(message = "Hello ALMÄSI MÄNPOWER LIMITED, I would like some help.") {
  return `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.example.com";
